export default function MetricCard({ label, value, sublabel, bg = 'bg-white' }) {
  return (
    <div className={`hard-border hard-shadow lift-on-hover rounded-2xl overflow-hidden ${bg}`}>
      <div className="flex items-center justify-between px-5 py-3.5 border-b-2 border-ink">
        <span className="font-extrabold uppercase tracking-wide text-sm">{label}</span>
        <span className="flex items-center justify-center h-9 min-w-9 px-2 rounded-full bg-white border-2 border-ink font-extrabold">
          {value}
        </span>
      </div>
      <div className="px-5 py-4">
        <span className="font-bold text-ink/70">{sublabel}</span>
      </div>
    </div>
  );
}
