export default function SearchCard({ value, onChange, onSubmit, isLoading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      id="subreddit-form"
      onSubmit={handleSubmit}
      className="hard-border hard-shadow rounded-2xl bg-white p-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
    >
      <div className="flex items-center flex-1 gap-2 text-2xl font-bold">
        <span className="text-ink/40">r/</span>
        <input
          id="subreddit-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter a subreddit, e.g. javascript"
          className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-ink/30 placeholder:font-medium placeholder:text-lg"
          autoComplete="off"
          spellCheck="false"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="tactile hard-border hard-shadow rounded-[28px] bg-cta px-7 py-3.5 font-extrabold text-white whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? 'CHECKING…' : 'CHECK VIBE →'}
      </button>
    </form>
  );
}
