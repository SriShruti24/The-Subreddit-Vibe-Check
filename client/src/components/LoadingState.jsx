export default function LoadingState({ subreddit }) {
  return (
    <div className="hard-border hard-shadow rounded-2xl bg-white p-10 text-center">
      <div
        className="mx-auto mb-4 h-10 w-10 rounded-full border-4 border-ink border-t-transparent animate-spin"
        aria-hidden="true"
      />
      <p className="text-xl font-extrabold">Reading the room in r/{subreddit}…</p>
      <p className="text-ink/60 font-medium mt-1">Fetching hot posts and scoring the vibe.</p>
    </div>
  );
}
