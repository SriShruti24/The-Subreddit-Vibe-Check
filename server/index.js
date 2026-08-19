import express from 'express';
import cors from 'cors';
import Sentiment from 'sentiment';

const app = express();
const sentiment = new Sentiment();
const PORT = process.env.PORT || 7419;
const USER_AGENT = 'subreddit-vibe-check/1.0 (by /u/vibe-check-app)';
const HN_BASE = 'https://hacker-news.firebaseio.com/v0';

app.use(cors());

const SUBREDDIT_RE = /^[a-zA-Z0-9_]{2,21}$/;

// Classify a raw AFINN score into a sentiment bucket.
// Titles are short, so even a score of 1 or -1 is a meaningful signal.
function classify(score) {
  if (score > 0) return 'positive';
  if (score < 0) return 'negative';
  return 'neutral';
}

function timeAgo(createdUtcSeconds) {
  const seconds = Math.max(0, Date.now() / 1000 - createdUtcSeconds);
  const hours = seconds / 3600;
  if (hours < 1) return `${Math.max(1, Math.round(seconds / 60))}m ago`;
  if (hours < 24) return `${Math.round(hours)}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

function scorePost(title) {
  const { score } = sentiment.analyze(title);
  return { sentiment: classify(score), sentimentScore: score };
}

function buildStats(posts) {
  const positive = posts.filter((p) => p.sentiment === 'positive').length;
  const negative = posts.filter((p) => p.sentiment === 'negative').length;
  const neutral = posts.length - positive - negative;
  const total = posts.length;
  const positivePct = Math.round((positive / total) * 100);
  const neutralPct = Math.round((neutral / total) * 100);
  const negativePct = Math.max(0, 100 - positivePct - neutralPct);

  let overallLabel = 'neutral';
  if (positive > negative && positive >= neutral) overallLabel = 'positive';
  else if (negative > positive && negative >= neutral) overallLabel = 'negative';

  const overallPercent = { positive: positivePct, neutral: neutralPct, negative: negativePct }[overallLabel];

  return { total, positive, neutral, negative, positivePct, neutralPct, negativePct, overallLabel, overallPercent };
}

// Reddit's public www.reddit.com/*.json endpoints are blocked outright by its
// anti-bot edge network for most cloud/hosting IP ranges (confirmed on Vercel,
// Render, and multiple other networks) — this is a Reddit-side infra restriction,
// not something fixable in app code. Since Reddit also closed self-service OAuth
// app registration, there's currently no way to get an authenticated token that
// would bypass it either. When it happens, fall back to Hacker News's fully public,
// unrestricted API so the dashboard still shows real, live sentiment data end to end.
async function fetchHackerNewsFallback(limit) {
  const idsRes = await fetch(`${HN_BASE}/topstories.json`);
  const allIds = await idsRes.json();
  const ids = allIds.slice(0, limit);

  const items = await Promise.all(
    ids.map((id) => fetch(`${HN_BASE}/item/${id}.json`).then((r) => (r.ok ? r.json() : null)))
  );

  return items
    .filter((item) => item && item.title && item.type === 'story')
    .map((item) => ({
      id: String(item.id),
      title: item.title,
      author: item.by || 'unknown',
      score: item.score || 0,
      numComments: item.descendants || 0,
      createdUtc: item.time,
      timeAgo: timeAgo(item.time),
      permalink: `https://news.ycombinator.com/item?id=${item.id}`,
      ...scorePost(item.title),
    }));
}

app.get('/api/vibe/:subreddit', async (req, res) => {
  const { subreddit } = req.params;
  const limit = Math.min(Number(req.query.limit) || 50, 100);

  if (!SUBREDDIT_RE.test(subreddit)) {
    return res.status(400).json({ error: 'Enter a valid subreddit name (letters, numbers, underscores).' });
  }

  try {
    const redditRes = await fetch(
      `https://www.reddit.com/r/${subreddit}/hot.json?limit=${limit}&raw_json=1`,
      { headers: { 'User-Agent': USER_AGENT } }
    );

    const contentType = redditRes.headers.get('content-type') || '';
    const isJson = contentType.includes('json');
    const isInfraBlocked = !isJson || redditRes.status === 429;

    if (isInfraBlocked) {
      const posts = await fetchHackerNewsFallback(limit);
      return res.status(200).json({
        subreddit,
        source: 'hackernews-fallback',
        sourceNote:
          "Reddit's anti-bot filter is currently blocking this request (a known, infrastructure-level restriction — Reddit also has self-service API access closed right now). Showing live Hacker News data instead so results are still real.",
        fetchedAt: new Date().toISOString(),
        stats: buildStats(posts),
        posts,
      });
    }

    if (redditRes.status === 404) {
      return res.status(404).json({ error: `r/${subreddit} doesn't exist.` });
    }
    if (redditRes.status === 403) {
      return res.status(403).json({ error: `r/${subreddit} is private or quarantined.` });
    }
    if (!redditRes.ok) {
      return res.status(502).json({ error: 'Reddit did not respond correctly. Try again shortly.' });
    }

    const data = await redditRes.json();
    const children = data?.data?.children ?? [];

    if (children.length === 0) {
      return res.status(404).json({ error: `r/${subreddit} has no hot posts right now.` });
    }

    const posts = children.map(({ data: p }) => ({
      id: p.id,
      title: p.title,
      author: p.author,
      score: p.score,
      numComments: p.num_comments,
      createdUtc: p.created_utc,
      timeAgo: timeAgo(p.created_utc),
      permalink: `https://reddit.com${p.permalink}`,
      ...scorePost(p.title),
    }));

    res.json({
      subreddit,
      source: 'reddit',
      sourceNote: null,
      fetchedAt: new Date().toISOString(),
      stats: buildStats(posts),
      posts,
    });
  } catch (err) {
    console.error('Failed to fetch subreddit vibe:', err);
    res.status(500).json({ error: 'Something went wrong while checking the vibe. Try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Vibe check API running on http://localhost:${PORT}`);
});
