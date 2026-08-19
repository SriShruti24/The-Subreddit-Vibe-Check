import { SENTIMENT_META, overallCopy } from '../utils/sentimentTheme';

export default function OverallVibeCard({ stats, sourceLabel }) {
  const meta = SENTIMENT_META[stats.overallLabel];

  return (
    <div className="hard-border hard-shadow rounded-2xl bg-white overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b-2 border-ink">
        <h2 className="font-extrabold uppercase tracking-wide">Overall Vibe</h2>
        <span className="font-extrabold text-lg">{stats.overallPercent}%</span>
      </div>
      <div className="p-8 text-center">
        <p className="text-6xl mb-3">{meta.emoji}</p>
        <p className="text-2xl font-extrabold uppercase tracking-wide mb-2">{meta.label}</p>
        <p className="text-ink/60 font-medium">{overallCopy(stats.overallLabel, sourceLabel)}</p>
      </div>
    </div>
  );
}
