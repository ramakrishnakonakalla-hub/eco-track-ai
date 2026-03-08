import { useState } from 'react';
import { activityAPI } from '../utils/api';
import './ActivityForm.css';

const TRANSPORT_OPTIONS = [
  { value: 'walking', label: '🚶 Walking', desc: '0 kg CO₂' },
  { value: 'bike', label: '🚲 Bicycle / E-bike', desc: '~0.5 kg CO₂' },
  { value: 'bus', label: '🚌 Bus / Public Transit', desc: '~0.8 kg CO₂' },
  { value: 'car', label: '🚗 Car / Drive', desc: '~2.3 kg CO₂' },
];

const FOOD_OPTIONS = [
  { value: 'vegetarian', label: '🥗 Vegetarian', desc: 'Lower impact (+0.5 kg)' },
  { value: 'meat', label: '🥩 Meat-based', desc: 'Higher impact (+2.5 kg)' },
];

const initialState = {
  transportType: 'bus',
  electricityUsage: '',
  foodHabit: 'vegetarian',
};

export default function ActivityForm({ onActivityLogged }) {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.electricityUsage || parseFloat(form.electricityUsage) < 0) {
      setError('Please enter a valid electricity usage (kWh).');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const result = await activityAPI.create({
        ...form,
        electricityUsage: parseFloat(form.electricityUsage),
      });
      setSuccess(true);
      setForm(initialState);
      onActivityLogged && onActivityLogged(result.activity);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      setError(err.message || 'Failed to log activity. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="activity-form card fade-in">
      <div className="form-header">
        <div className="form-header-icon">🌿</div>
        <div>
          <h2 className="form-title">Log Today's Activity</h2>
          <p className="form-subtitle">Track your daily carbon footprint</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-body">
        {/* Transport Mode */}
        <div className="form-group">
          <label className="form-label">Transport Mode</label>
          <div className="option-cards">
            {TRANSPORT_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`option-card ${form.transportType === opt.value ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="transportType"
                  value={opt.value}
                  checked={form.transportType === opt.value}
                  onChange={handleChange}
                  hidden
                />
                <span className="option-label">{opt.label}</span>
                <span className="option-desc">{opt.desc}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Electricity Usage */}
        <div className="form-group">
          <label className="form-label" htmlFor="electricity">
            Electricity Usage
          </label>
          <div className="input-group">
            <span className="input-icon">⚡</span>
            <input
              id="electricity"
              type="number"
              name="electricityUsage"
              className="form-input with-icon"
              placeholder="e.g. 5"
              value={form.electricityUsage}
              onChange={handleChange}
              min="0"
              step="0.1"
              required
            />
            <span className="input-suffix">kWh</span>
          </div>
          <span className="form-hint">~0.85 kg CO₂ per kWh • Average home: 10–30 kWh/day</span>
        </div>

        {/* Food Habit */}
        <div className="form-group">
          <label className="form-label">Food Habit Today</label>
          <div className="option-cards two-col">
            {FOOD_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`option-card ${form.foodHabit === opt.value ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="foodHabit"
                  value={opt.value}
                  checked={form.foodHabit === opt.value}
                  onChange={handleChange}
                  hidden
                />
                <span className="option-label">{opt.label}</span>
                <span className="option-desc">{opt.desc}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Error / Success */}
        {error && <div className="form-alert error">{error}</div>}
        {success && (
          <div className="form-alert success">
            ✅ Activity logged successfully! Your carbon footprint has been calculated.
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-full btn-lg"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner" /> Calculating...
            </>
          ) : (
            <>
              <span>🌍</span> Calculate Carbon Footprint
            </>
          )}
        </button>
      </form>
    </div>
  );
}
