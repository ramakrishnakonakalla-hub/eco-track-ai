import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine
} from 'recharts';
import './WeeklyChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-date">{label}</p>
        <p className="tooltip-carbon">
          🌍 {payload[0].value} kg CO₂
        </p>
        {payload[1] && (
          <p className="tooltip-score">
            🌿 Eco Score: {Math.round(payload[1].value)}
          </p>
        )}
      </div>
    );
  }
  return null;
};

const formatDate = (dateStr) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const d = new Date(dateStr + 'T00:00:00');
  return days[d.getDay()];
};

const getBarColor = (value) => {
  if (value === 0) return '#334155';
  if (value <= 3) return '#22c55e';
  if (value <= 6) return '#86efac';
  if (value <= 10) return '#facc15';
  return '#f87171';
};

export default function WeeklyChart({ weeklyData }) {
  const hasData = weeklyData && weeklyData.some((d) => d.totalCarbon > 0);
  const totalWeekly = weeklyData ? weeklyData.reduce((s, d) => s + d.totalCarbon, 0).toFixed(2) : 0;
  const avgEco = weeklyData && hasData
    ? Math.round(weeklyData.filter(d => d.avgEcoScore > 0).reduce((s, d) => s + d.avgEcoScore, 0)
        / weeklyData.filter(d => d.avgEcoScore > 0).length)
    : 0;

  const chartData = weeklyData
    ? weeklyData.map((d) => ({
        ...d,
        day: formatDate(d.date),
        totalCarbon: parseFloat(d.totalCarbon.toFixed(2)),
      }))
    : [];

  return (
    <div className="weekly-chart card fade-in">
      <div className="chart-header">
        <div className="section-title">
          <span>📈</span>
          Weekly Carbon Progress
        </div>
        {hasData && (
          <div className="chart-stats">
            <div className="chart-stat">
              <span className="stat-value">{totalWeekly}</span>
              <span className="stat-label">kg CO₂ week</span>
            </div>
            <div className="stat-divider" />
            <div className="chart-stat">
              <span className="stat-value eco">{avgEco}</span>
              <span className="stat-label">avg eco score</span>
            </div>
          </div>
        )}
      </div>

      {!hasData ? (
        <div className="chart-empty">
          <span>📊</span>
          <p>No data for this week yet. Log activities to see your progress.</p>
        </div>
      ) : (
        <div className="chart-area">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                unit=" kg"
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <ReferenceLine y={5} stroke="rgba(34,197,94,0.3)" strokeDasharray="4 4" />
              <Bar dataKey="totalCarbon" radius={[6, 6, 0, 0]} maxBarSize={40}>
                {chartData.map((entry, idx) => (
                  <Cell key={idx} fill={getBarColor(entry.totalCarbon)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="chart-legend">
            <div className="legend-item"><span style={{ background: '#22c55e' }} />≤3 kg: Low</div>
            <div className="legend-item"><span style={{ background: '#facc15' }} />≤6 kg: Moderate</div>
            <div className="legend-item"><span style={{ background: '#f87171' }} />&gt;10 kg: High</div>
          </div>
        </div>
      )}
    </div>
  );
}
