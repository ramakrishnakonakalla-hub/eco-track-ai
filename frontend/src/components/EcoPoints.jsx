import './EcoPoints.css';

const LEVELS = [
  { min: 0, max: 100, name: 'Eco Seedling', icon: '🌱', color: '#86efac' },
  { min: 100, max: 300, name: 'Green Explorer', icon: '🌿', color: '#22c55e' },
  { min: 300, max: 600, name: 'Eco Guardian', icon: '🌳', color: '#16a34a' },
  { min: 600, max: 1000, name: 'Climate Hero', icon: '🦸', color: '#38bdf8' },
  { min: 1000, max: Infinity, name: 'Earth Champion', icon: '🌍', color: '#facc15' },
];

const getLevel = (points) => LEVELS.find((l) => points >= l.min && points < l.max) || LEVELS[0];

const getProgress = (points, level) => {
  if (level.max === Infinity) return 100;
  return Math.min(100, ((points - level.min) / (level.max - level.min)) * 100);
};

export default function EcoPoints({ history }) {
  const totalPoints = history
    ? history.reduce((sum, a) => sum + (a.ecoScore || 0), 0)
    : 0;

  const totalActivities = history ? history.length : 0;
  const avgScore = totalActivities > 0 ? Math.round(totalPoints / totalActivities) : 0;
  const currentLevel = getLevel(totalPoints);
  const progress = getProgress(totalPoints, currentLevel);
  const nextLevel = LEVELS[LEVELS.indexOf(currentLevel) + 1];

  return (
    <div className="eco-points card fade-in">
      <div className="section-title">
        <span>🏆</span>
        Eco Points & Level
      </div>

      <div className="level-display">
        <div className="level-icon" style={{ background: `${currentLevel.color}18`, borderColor: `${currentLevel.color}40` }}>
          {currentLevel.icon}
        </div>
        <div className="level-info">
          <span className="level-name" style={{ color: currentLevel.color }}>
            {currentLevel.name}
          </span>
          <span className="points-total">
            <strong style={{ color: currentLevel.color }}>{totalPoints.toLocaleString()}</strong>
            {' '}eco points
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="level-progress">
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%`, background: currentLevel.color }}
          />
        </div>
        {nextLevel && (
          <div className="progress-labels">
            <span>{currentLevel.min} pts</span>
            <span style={{ color: currentLevel.color }}>{nextLevel.min} pts → {nextLevel.name} {nextLevel.icon}</span>
          </div>
        )}
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-box">
          <span className="stat-box-value">{totalActivities}</span>
          <span className="stat-box-label">Activities</span>
        </div>
        <div className="stat-box">
          <span className="stat-box-value" style={{ color: '#22c55e' }}>{avgScore}</span>
          <span className="stat-box-label">Avg Score</span>
        </div>
        <div className="stat-box">
          <span className="stat-box-value" style={{ color: '#38bdf8' }}>
            {LEVELS.indexOf(currentLevel) + 1}/{LEVELS.length}
          </span>
          <span className="stat-box-label">Level</span>
        </div>
      </div>
    </div>
  );
}
