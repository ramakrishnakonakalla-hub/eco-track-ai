import { useState, useEffect, useCallback } from 'react';
import ActivityForm from '../components/ActivityForm';
import CarbonScoreCard from '../components/CarbonScoreCard';
import WeeklyChart from '../components/WeeklyChart';
import AISuggestions from '../components/AISuggestions';
import EcoPoints from '../components/EcoPoints';
import { activityAPI } from '../utils/api';
import './Dashboard.css';

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [latestActivity, setLatestActivity] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  const fetchData = useCallback(async () => {
    try {
      const [historyRes, weeklyRes] = await Promise.all([
        activityAPI.getHistory(),
        activityAPI.getWeekly(),
      ]);
      const acts = historyRes.activities || [];
      setHistory(acts);
      setLatestActivity(acts[0] || null);
      setWeeklyData(weeklyRes.weekly || []);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleActivityLogged = (newActivity) => {
    setLatestActivity(newActivity);
    setHistory((prev) => [newActivity, ...prev].slice(0, 20));
    // Refresh weekly
    activityAPI.getWeekly().then((r) => setWeeklyData(r.weekly || [])).catch(() => {});
  };

  const totalCarbon = history.reduce((s, a) => s + a.carbonFootprint, 0).toFixed(1);

  return (
    <div className="dashboard-layout">
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-brand">
          <span className="brand-icon">🌱</span>
          <div>
            <span className="brand-name">EcoTrack <span className="brand-accent">AI</span></span>
            <span className="brand-tagline">Carbon Footprint Tracker</span>
          </div>
        </div>
        <nav className="navbar-nav">
          <button
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📋 History
          </button>
        </nav>
        <div className="navbar-stats">
          <div className="navbar-stat">
            <span className="ns-value">{history.length}</span>
            <span className="ns-label">Logs</span>
          </div>
          <div className="ns-divider" />
          <div className="navbar-stat">
            <span className="ns-value">{totalCarbon}</span>
            <span className="ns-label">kg CO₂</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="dashboard-main container">
        {activeTab === 'dashboard' && (
          <div className="dashboard-grid fade-in">
            {/* Left: Form + Eco Points */}
            <div className="col-left">
              <ActivityForm onActivityLogged={handleActivityLogged} />
              <EcoPoints history={history} />
            </div>

            {/* Center: Score + Chart */}
            <div className="col-center">
              {loadingData ? (
                <div className="card skeleton-card">
                  <div className="skeleton" style={{ height: 20, width: '40%', marginBottom: 12 }} />
                  <div className="skeleton" style={{ height: 120 }} />
                </div>
              ) : (
                <CarbonScoreCard activity={latestActivity} />
              )}
              <WeeklyChart weeklyData={weeklyData} />
            </div>

            {/* Right: AI Suggestions */}
            <div className="col-right">
              <AISuggestions latestActivity={latestActivity} />
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="history-page fade-in">
            <div className="history-header">
              <h2 className="section-title">
                <span>📋</span>
                Activity History
              </h2>
              <span className="badge badge-green">{history.length} records</span>
            </div>

            {history.length === 0 ? (
              <div className="card history-empty">
                <span>🌿</span>
                <p>No activities logged yet. Start tracking your carbon footprint!</p>
                <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('dashboard')}>
                  Log First Activity
                </button>
              </div>
            ) : (
              <div className="history-table card">
                <div className="table-scroll">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Date & Time</th>
                        <th>Transport</th>
                        <th>Electricity (kWh)</th>
                        <th>Food</th>
                        <th>CO₂ (kg)</th>
                        <th>Eco Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((a, i) => (
                        <tr key={a._id} className="table-row">
                          <td className="row-num">{i + 1}</td>
                          <td className="row-date">
                            {new Date(a.timestamp).toLocaleString('en-IN', {
                              dateStyle: 'medium', timeStyle: 'short'
                            })}
                          </td>
                          <td>
                            <span className="transport-badge">
                              {{ car: '🚗', bike: '🚲', bus: '🚌', walking: '🚶' }[a.transportType]}
                              {' '}{a.transportType}
                            </span>
                          </td>
                          <td className="center">{a.electricityUsage}</td>
                          <td className="center">
                            {a.foodHabit === 'vegetarian' ? '🥗' : '🥩'} {a.foodHabit}
                          </td>
                          <td>
                            <span className={`carbon-pill ${a.carbonFootprint <= 4 ? 'low' : a.carbonFootprint <= 8 ? 'mid' : 'high'}`}>
                              {a.carbonFootprint} kg
                            </span>
                          </td>
                          <td>
                            <div className="score-bar-cell">
                              <span className="score-num" style={{ color: a.ecoScore >= 60 ? '#22c55e' : a.ecoScore >= 40 ? '#facc15' : '#f87171' }}>
                                {a.ecoScore}
                              </span>
                              <div className="mini-bar">
                                <div
                                  className="mini-fill"
                                  style={{
                                    width: `${a.ecoScore}%`,
                                    background: a.ecoScore >= 60 ? '#22c55e' : a.ecoScore >= 40 ? '#facc15' : '#f87171'
                                  }}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>🌍 EcoTrack AI — Track, Reduce, Heal the Planet</p>
        <p className="footer-sub">Built with 💚 using MERN Stack + Google Gemini AI</p>
      </footer>
    </div>
  );
}
