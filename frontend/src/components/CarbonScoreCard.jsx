import './CarbonScoreCard.css';

const getScoreColor = (score) => {
  if (score >= 80) return '#22c55e';
  if (score >= 60) return '#86efac';
  if (score >= 40) return '#facc15';
  if (score >= 20) return '#fb923c';
  return '#f87171';
};

const getScoreLabel = (score) => {
  if (score >= 80) return 'Excellent 🌟';
  if (score >= 60) return 'Good 🌿';
  if (score >= 40) return 'Fair ⚡';
  if (score >= 20) return 'Poor 🔥';
  return 'Critical ❌';
};

const getCarbonLevel = (carbon) => {
  if (carbon <= 3) return { label: 'Low Emissions', color: '#22c55e', icon: '🌱' };
  if (carbon <= 6) return { label: 'Moderate Emissions', color: '#facc15', icon: '⚡' };
  if (carbon <= 10) return { label: 'High Emissions', color: '#fb923c', icon: '🔥' };
  return { label: 'Very High Emissions', color: '#f87171', icon: '💨' };
};

export default function CarbonScoreCard({ activity }) {
  if (!activity) {
    return (
      <div className="score-card card fade-in">
        <div className="score-card-empty">
          <div className="empty-icon">🌍</div>
          <p className="empty-title">No Data Yet</p>
          <p className="empty-desc">Log your first activity to see your carbon footprint score.</p>
        </div>
      </div>
    );
  }

  const { carbonFootprint, ecoScore, transportType, electricityUsage, foodHabit } = activity;
  const scoreColor = getScoreColor(ecoScore);
  const scoreLabel = getScoreLabel(ecoScore);
  const carbonLevel = getCarbonLevel(carbonFootprint);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (ecoScore / 100) * circumference;

  return (
    <div className="score-card card fade-in">
      <div className="section-title">
        <span>📊</span>
        Today's Carbon Score
      </div>

      <div className="score-layout">
        {/* Circular Progress */}
        <div className="eco-ring-wrapper">
          <svg className="eco-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke={scoreColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="ring-progress"
              style={{ filter: `drop-shadow(0 0 8px ${scoreColor}50)` }}
            />
          </svg>
          <div className="eco-ring-center">
            <span className="ring-score" style={{ color: scoreColor }}>{ecoScore}</span>
            <span className="ring-label-sm">ECO SCORE</span>
          </div>
        </div>

        {/* Score Info */}
        <div className="score-info">
          <div className="score-badge" style={{ color: scoreColor, background: `${scoreColor}18` }}>
            {scoreLabel}
          </div>

          <div className="carbon-total">
            <span className="carbon-value" style={{ color: carbonLevel.color }}>
              {carbonLevel.icon} {carbonFootprint} kg
            </span>
            <span className="carbon-unit">CO₂ today</span>
          </div>

          <div className="carbon-level" style={{ color: carbonLevel.color }}>
            {carbonLevel.label}
          </div>

          <div className="activity-breakdown">
            <div className="breakdown-item">
              <span className="breakdown-icon">
                {{ car: '🚗', bike: '🚲', bus: '🚌', walking: '🚶' }[transportType]}
              </span>
              <span className="breakdown-label">{transportType}</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-icon">⚡</span>
              <span className="breakdown-label">{electricityUsage} kWh</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-icon">
                {foodHabit === 'vegetarian' ? '🥗' : '🥩'}
              </span>
              <span className="breakdown-label">{foodHabit}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
