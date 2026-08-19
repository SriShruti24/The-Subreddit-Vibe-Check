import VibeIcon from './VibeIcon';

export default function Header({ onCheckVibeClick }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <VibeIcon />
          <h1
            className="font-extrabold leading-none"
            style={{ fontSize: 'clamp(42px, 5vw, 64px)', letterSpacing: '-2px' }}
          >
            <span className="text-ink">The Subreddit </span>
            <span className="text-cta">Vibe Check.</span>
          </h1>
        </div>
        <p className="text-lg text-ink/60 font-medium">See what Reddit is feeling right now.</p>
      </div>

      <button
        type="button"
        onClick={onCheckVibeClick}
        className="hidden sm:inline-flex tactile hard-border hard-shadow shrink-0 self-start sm:self-auto rounded-[28px] bg-cta px-6 py-3.5 font-extrabold text-white whitespace-nowrap"
      >
        CHECK VIBE →
      </button>
    </header>
  );
}
