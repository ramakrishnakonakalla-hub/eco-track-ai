/**
 * Carbon Footprint Calculation Utility
 * Emission factors based on simplified environmental data
 */

// Emission factors (kg CO₂)
const EMISSION_FACTORS = {
  transport: {
    car: 2.3,
    bike: 0.5,
    bus: 0.8,
    walking: 0,
  },
  electricity: 0.85, // kg CO₂ per kWh
  food: {
    meat: 2.5,
    vegetarian: 0.5,
  },
};

/**
 * Calculate total carbon footprint from daily activities
 * @param {string} transportType - 'car' | 'bike' | 'bus' | 'walking'
 * @param {number} electricityUsage - kWh consumed
 * @param {string} foodHabit - 'meat' | 'vegetarian'
 * @returns {{ carbonFootprint: number, ecoScore: number }}
 */
const calculateCarbon = (transportType, electricityUsage, foodHabit) => {
  const transportCarbon = EMISSION_FACTORS.transport[transportType] || 0;
  const electricityCarbon = electricityUsage * EMISSION_FACTORS.electricity;
  const foodCarbon = EMISSION_FACTORS.food[foodHabit] || 0;

  const totalCarbon = parseFloat(
    (transportCarbon + electricityCarbon + foodCarbon).toFixed(2)
  );

  // Eco score: starts at 100, penalised by 5 points per kg CO₂
  // Bonus +10 for walking or vegetarian choices
  let ecoScore = 100 - totalCarbon * 5;
  if (transportType === 'walking') ecoScore += 5;
  if (foodHabit === 'vegetarian') ecoScore += 5;

  ecoScore = Math.round(Math.max(0, Math.min(100, ecoScore)));

  return { carbonFootprint: totalCarbon, ecoScore };
};

/**
 * Categorize eco score into a label
 */
const getEcoLabel = (ecoScore) => {
  if (ecoScore >= 80) return 'Excellent 🌟';
  if (ecoScore >= 60) return 'Good 🌿';
  if (ecoScore >= 40) return 'Fair ⚡';
  if (ecoScore >= 20) return 'Poor 🔥';
  return 'Critical ❌';
};

module.exports = { calculateCarbon, getEcoLabel, EMISSION_FACTORS };
