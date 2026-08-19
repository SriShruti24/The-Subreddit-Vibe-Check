import { SORT_OPTIONS } from '../utils/sentimentTheme';

export default function SortControl({ value, onChange }) {
  return (
    <div className="relative hard-border rounded-full bg-white px-5 py-2">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent outline-none font-extrabold text-sm uppercase pr-6 cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            Sort: {opt.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-bold">▾</span>
    </div>
  );
}
