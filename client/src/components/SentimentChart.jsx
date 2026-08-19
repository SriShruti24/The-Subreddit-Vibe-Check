import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const COLORS = {
  positive: '#FFE66D',
  neutral: '#66CDBD',
  negative: '#FFB09F',
};

export default function SentimentChart({ stats }) {
  const data = [
    { key: 'positive', name: 'Positive', value: stats.positive, pct: stats.positivePct },
    { key: 'neutral', name: 'Neutral', value: stats.neutral, pct: stats.neutralPct },
    { key: 'negative', name: 'Negative', value: stats.negative, pct: stats.negativePct },
  ];

  return (
    <div className="hard-border hard-shadow rounded-2xl bg-white overflow-hidden h-full">
      <div className="px-6 py-4 border-b-2 border-ink">
        <h2 className="font-extrabold uppercase tracking-wide">Sentiment Breakdown</h2>
      </div>
      <div className="p-6 flex flex-col items-center gap-6">
        <div className="w-full h-56 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="62%"
                outerRadius="90%"
                paddingAngle={3}
                stroke="#111111"
                strokeWidth={2}
              >
                {data.map((entry) => (
                  <Cell key={entry.key} fill={COLORS[entry.key]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-extrabold">{stats.total}</span>
            <span className="text-xs font-bold uppercase text-ink/50">posts</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 w-full">
          {data.map((entry) => (
            <div key={entry.key} className="flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-sm border-2 border-ink"
                style={{ backgroundColor: COLORS[entry.key] }}
              />
              <span className="font-bold text-sm">
                {entry.name} · {entry.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
