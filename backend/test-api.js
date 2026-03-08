const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting API Validation Tests...\n');
  try {
    // 1. Test POST /api/activity
    console.log('--- Testing POST /activity ---');
    const postRes = await axios.post(`${API_URL}/activity`, {
      transportType: 'bus',
      electricityUsage: 15,
      foodHabit: 'vegetarian'
    });
    console.log('Status:', postRes.status);
    console.log('Response:', JSON.stringify(postRes.data, null, 2));
    const activityInfo = postRes.data.activity;
    
    // 2. Test GET /api/activity/history
    console.log('\n--- Testing GET /activity/history ---');
    const historyRes = await axios.get(`${API_URL}/activity/history`);
    console.log('Status:', historyRes.status);
    console.log(`Found ${historyRes.data.activities.length} activities.`);
    console.log('Latest Activity Footprint:', historyRes.data.activities[0].carbonFootprint);

    // 3. Test GET /api/activity/weekly
    console.log('\n--- Testing GET /activity/weekly ---');
    const weeklyRes = await axios.get(`${API_URL}/activity/weekly`);
    console.log('Status:', weeklyRes.status);
    console.log('Weekly Data Days:', weeklyRes.data.weekly.length);
    console.log('Today\'s Data:', weeklyRes.data.weekly[6]);

    // 4. Test POST /api/ai/suggestions
    console.log('\n--- Testing POST /ai/suggestions ---');
    const aiRes = await axios.post(`${API_URL}/ai/suggestions`, {
      carbonFootprint: activityInfo.carbonFootprint,
      transportType: activityInfo.transportType,
      electricityUsage: activityInfo.electricityUsage,
      foodHabit: activityInfo.foodHabit,
      ecoScore: activityInfo.ecoScore
    });
    console.log('Status:', aiRes.status);
    console.log(`Fallback Used: ${aiRes.data.fallback}`);
    console.log('Suggestions Count:', aiRes.data.suggestions.length);
    console.log('First Suggestion:', aiRes.data.suggestions[0].title);

    console.log('\n✅ All endpoints tested successfully!');
  } catch (error) {
    console.error('❌ Test failed:', error.response ? error.response.data : error.message);
  }
}

runTests();
