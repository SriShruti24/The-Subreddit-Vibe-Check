import { FILTER_OPTIONS, SENTIMENT_META } from '../utils/sentimentTheme';

export default function Filters({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {FILTER_OPTIONS.map((key) => {
        const isActive = active === key;
        const meta = key === 'all' ? null : SENTIMENT_META[key];
        const bg = isActive ? meta?.bg ?? 'bg-ink' : 'bg-white';
        const textClass = isActive && key === 'all' ? 'text-white' : 'text-ink';

        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            className={`tactile-sm hard-border rounded-full px-5 py-2 font-extrabold uppercase text-sm ${bg} ${textClass} ${
              isActive ? 'hard-shadow-sm' : ''
            }`}
          >
            {key === 'all' ? 'All' : meta.label}
          </button>
        );
      })}
    </div>
  );
}
