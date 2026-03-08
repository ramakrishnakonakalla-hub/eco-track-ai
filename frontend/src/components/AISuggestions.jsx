import { useState } from 'react';
import { aiAPI } from '../utils/api';
import './AISuggestions.css';

export default function AISuggestions({ latestActivity }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFallback, setIsFallback] = useState(false);

  const fetchSuggestions = async () => {
    if (!latestActivity) return;
    setLoading(true);
    setError('');
    setIsFallback(false);
    try {
      const { carbonFootprint, ecoScore, transportType, electricityUsage, foodHabit } = latestActivity;
      const result = await aiAPI.getSuggestions({
        carbonFootprint,
        ecoScore,
        transportType,
        electricityUsage,
        foodHabit,
      });
      setSuggestions(result.suggestions || []);
      setIsFallback(result.fallback || false);
    } catch (err) {
      setError('Failed to get AI suggestions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-suggestions card fade-in">
      <div className="ai-header">
        <div className="ai-title-row">
          <div className="ai-icon">🤖</div>
          <div>
            <h3 className="ai-title">AI Sustainability Advisor</h3>
            <p className="ai-subtitle">Powered by Google Gemini</p>
          </div>
          {isFallback && (
            <span className="badge-fallback">Offline Mode</span>
          )}
        </div>

        {!latestActivity ? (
          <div className="ai-empty">
            <p>📝 Log an activity first to get personalized AI sustainability advice.</p>
          </div>
        ) : suggestions.length === 0 && !loading ? (
          <div className="ai-cta">
            <p className="ai-cta-desc">
              Your carbon footprint today is{' '}
              <strong style={{ color: '#22c55e' }}>{latestActivity.carbonFootprint} kg CO₂</strong>.
              Get 3 personalized actions to reduce it.
            </p>
            <button className="btn btn-primary" onClick={fetchSuggestions} disabled={loading}>
              ✨ Get AI Suggestions
            </button>
          </div>
        ) : null}
      </div>

      {loading && (
        <div className="ai-loading">
          <div className="loading-dots">
            <span /><span /><span />
          </div>
          <p>Gemini AI is analyzing your carbon footprint...</p>
        </div>
      )}

      {error && <div className="ai-error">{error}</div>}

      {suggestions.length > 0 && !loading && (
        <div className="suggestions-list fade-in">
          {suggestions.map((s, i) => (
            <div key={i} className="suggestion-item" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="suggestion-number">{i + 1}</div>
              <div className="suggestion-content">
                <div className="suggestion-header">
                  <span className="suggestion-icon">{s.icon}</span>
                  <h4 className="suggestion-title">{s.title}</h4>
                </div>
                <p className="suggestion-desc">{s.description}</p>
                <div className="suggestion-impact">
                  <span className="impact-badge">💚 {s.impact}</span>
                </div>
              </div>
            </div>
          ))}
          <button
            className="btn btn-outline btn-sm refresh-btn"
            onClick={fetchSuggestions}
            disabled={loading}
          >
            🔄 Refresh Suggestions
          </button>
        </div>
      )}
    </div>
  );
}
