const SUGGESTIONS = ['javascript', 'technology', 'AskReddit', 'funny'];

export default function IdleState({ onPick }) {
  return (
    <div className="hard-border hard-shadow rounded-2xl bg-white p-10 text-center">
      <p className="text-2xl font-extrabold mb-2">Pick a subreddit to check its vibe 👀</p>
      <p className="text-ink/60 font-medium mb-6">
        We'll pull the top 50 hot posts and score how positive, neutral, or negative they feel.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {SUGGESTIONS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => onPick(name)}
            className="tactile-sm hard-border hard-shadow-sm rounded-full bg-white px-5 py-2 font-bold"
          >
            r/{name}
          </button>
        ))}
      </div>
    </div>
  );
}
