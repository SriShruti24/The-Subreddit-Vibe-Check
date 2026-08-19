import { useMemo, useState } from 'react';
import Header from './components/Header';
import SearchCard from './components/SearchCard';
import IdleState from './components/IdleState';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import OverallVibeCard from './components/OverallVibeCard';
import FallbackNotice from './components/FallbackNotice';
import MetricCard from './components/MetricCard';
import SentimentChart from './components/SentimentChart';
import Filters from './components/Filters';
import SortControl from './components/SortControl';
import PostsList from './components/PostsList';

// In dev this stays empty and Vite's proxy (see vite.config.js) forwards /api to the
// local server. In production the frontend and backend are deployed separately
// (Vercel + Render), so this must point at the deployed backend's full URL — set via
// the VITE_API_URL environment variable in the Vercel project settings.
const API_BASE = import.meta.env.VITE_API_URL || '';

const SENTIMENT_RANK = { positive: 0, neutral: 1, negative: 2 };

function sortPosts(posts, sortBy) {
  const sorted = [...posts];
  switch (sortBy) {
    case 'comments':
      return sorted.sort((a, b) => b.numComments - a.numComments);
    case 'sentiment':
      return sorted.sort(
        (a, b) => SENTIMENT_RANK[a.sentiment] - SENTIMENT_RANK[b.sentiment] || b.score - a.score
      );
    case 'newest':
      return sorted.sort((a, b) => b.createdUtc - a.createdUtc);
    case 'score':
    default:
      return sorted.sort((a, b) => b.score - a.score);
  }
}

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | error | success
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('score');

  const checkVibe = async (name) => {
    const subreddit = (name ?? inputValue).trim().replace(/^r\//i, '');
    if (!subreddit) return;

    setInputValue(subreddit);
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch(`${API_BASE}/api/vibe/${encodeURIComponent(subreddit)}`);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Something went wrong.');
      }

      setData(json);
      setFilter('all');
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  };

  const visiblePosts = useMemo(() => {
    if (!data) return [];
    const filtered = filter === 'all' ? data.posts : data.posts.filter((p) => p.sentiment === filter);
    return sortPosts(filtered, sortBy);
  }, [data, filter, sortBy]);

  const focusSearch = () => {
    const el = document.getElementById('subreddit-input');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el?.focus();
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1220px] px-8 pt-10 pb-20">
        <Header onCheckVibeClick={focusSearch} />

        <div className="mt-20">
          <SearchCard
            value={inputValue}
            onChange={setInputValue}
            onSubmit={() => checkVibe()}
            isLoading={status === 'loading'}
          />
        </div>

        <div className="mt-16 flex flex-col gap-[60px]">
          {status === 'idle' && <IdleState onPick={checkVibe} />}
          {status === 'loading' && <LoadingState subreddit={inputValue} />}
          {status === 'error' && <ErrorState message={errorMsg} onRetry={() => checkVibe()} />}

          {status === 'success' && data && (
            <>
              {data.source === 'hackernews-fallback' && <FallbackNotice message={data.sourceNote} />}

              <OverallVibeCard
                stats={data.stats}
                sourceLabel={data.source === 'hackernews-fallback' ? 'Hacker News' : 'Reddit'}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                  label="Posts Analyzed"
                  value={data.stats.total}
                  sublabel={
                    data.source === 'hackernews-fallback'
                      ? `from Hacker News (r/${data.subreddit} unavailable)`
                      : `from r/${data.subreddit}`
                  }
                  bg="bg-white"
                />
                <MetricCard
                  label="Positive"
                  value={data.stats.positive}
                  sublabel={`${data.stats.positivePct}% of posts`}
                  bg="bg-yellow"
                />
                <MetricCard
                  label="Neutral"
                  value={data.stats.neutral}
                  sublabel={`${data.stats.neutralPct}% of posts`}
                  bg="bg-teal"
                />
                <MetricCard
                  label="Negative"
                  value={data.stats.negative}
                  sublabel={`${data.stats.negativePct}% of posts`}
                  bg="bg-salmon"
                />
              </div>

              <SentimentChart stats={data.stats} />

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <Filters active={filter} onChange={setFilter} />
                  <SortControl value={sortBy} onChange={setSortBy} />
                </div>
                <PostsList
                  posts={visiblePosts}
                  title={data.source === 'hackernews-fallback' ? 'Top Stories' : 'Hot Posts'}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
