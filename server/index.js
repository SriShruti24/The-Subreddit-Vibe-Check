import express from 'express';
import cors from 'cors';
import Sentiment from 'sentiment';

const app = express();
const sentiment = new Sentiment();
const PORT = process.env.PORT || 7419;
const USER_AGENT = 'subreddit-vibe-check/1.0 (by /u/vibe-check-app)';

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

app.get('/api/vibe/:subreddit', async (req, res) => {
  const { subreddit } = req.params;
  const limit = Math.min(Number(req.query.limit) || 50, 100);

  if (!SUBREDDIT_RE.test(subreddit)) {
    return res.status(400).json({ error: 'Enter a valid subreddit name (letters, numbers, underscores).' });
  }

  try {
    const redditRes = await fetch(
      `https://www.reddit.com/r/${subreddit}/hot.json?limit=${limit}&raw_json=1`,
      {
        headers: {
          'User-Agent': USER_AGENT,
        },
      }
    );

    const contentType = redditRes.headers.get('content-type') || '';
    const isJson = contentType.includes('json');

    // Reddit's edge network blocks some hosting/datacenter IPs outright and answers
    // with an HTML "403 Blocked" page instead of a real API error. That is not the
    // same thing as an actual private/nonexistent subreddit, so it needs its own message.
    if (!isJson) {
      return res.status(502).json({
        error: "Reddit blocked this request from our server's network (its anti-bot filter flags some hosting IPs). This is a known Reddit-side restriction, not a bug in the app.",
      });
    }

    if (redditRes.status === 404) {
      return res.status(404).json({ error: `r/${subreddit} doesn't exist.` });
    }
    if (redditRes.status === 403) {
      return res.status(403).json({ error: `r/${subreddit} is private or quarantined.` });
    }
    if (redditRes.status === 429) {
      return res.status(429).json({ error: 'Reddit is rate-limiting us right now. Try again in a moment.' });
    }
    if (!redditRes.ok) {
      return res.status(502).json({ error: 'Reddit did not respond correctly. Try again shortly.' });
    }

    const data = await redditRes.json();
    const children = data?.data?.children ?? [];

    if (children.length === 0) {
      return res.status(404).json({ error: `r/${subreddit} has no hot posts right now.` });
    }

    let positive = 0;
    let neutral = 0;
    let negative = 0;

    const posts = children.map(({ data: p }) => {
      const { score: sentimentScore } = sentiment.analyze(p.title);
      const label = classify(sentimentScore);
      if (label === 'positive') positive += 1;
      else if (label === 'negative') negative += 1;
      else neutral += 1;

      return {
        id: p.id,
        title: p.title,
        author: p.author,
        score: p.score,
        numComments: p.num_comments,
        createdUtc: p.created_utc,
        timeAgo: timeAgo(p.created_utc),
        permalink: `https://reddit.com${p.permalink}`,
        sentiment: label,
        sentimentScore,
      };
    });

    const total = posts.length;
    const positivePct = Math.round((positive / total) * 100);
    const neutralPct = Math.round((neutral / total) * 100);
    const negativePct = Math.max(0, 100 - positivePct - neutralPct);

    let overallLabel = 'neutral';
    if (positive > negative && positive >= neutral) overallLabel = 'positive';
    else if (negative > positive && negative >= neutral) overallLabel = 'negative';

    const overallPercent = { positive: positivePct, neutral: neutralPct, negative: negativePct }[overallLabel];

    res.json({
      subreddit,
      fetchedAt: new Date().toISOString(),
      stats: {
        total,
        positive,
        neutral,
        negative,
        positivePct,
        neutralPct,
        negativePct,
        overallLabel,
        overallPercent,
      },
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
