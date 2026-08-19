import { SENTIMENT_META } from '../utils/sentimentTheme';

export default function SentimentBadge({ sentiment }) {
  const meta = SENTIMENT_META[sentiment];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full hard-border px-3 py-1 text-xs font-extrabold uppercase ${meta.bg}`}
    >
      {meta.label}
    </span>
  );
}
