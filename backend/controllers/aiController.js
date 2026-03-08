const { GoogleGenAI } = require("@google/genai");

/**
 * POST /api/ai/suggestions
 * Generate personalized eco-friendly suggestions using Google Gemini
 */
const getSuggestions = async (req, res) => {
  try {
    const { carbonFootprint, transportType, electricityUsage, foodHabit, ecoScore } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: "Gemini API key not configured." });
    }

    // Initialize Gemini
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const prompt = `
You are an expert sustainability advisor.

User carbon footprint data:
Total Carbon Footprint: ${carbonFootprint} kg CO2
Transport Mode: ${transportType}
Electricity Usage: ${electricityUsage} kWh
Food Habit: ${foodHabit}
Eco Score: ${ecoScore}/100

Provide exactly 3 eco-friendly suggestions to reduce their carbon footprint tomorrow.

Return ONLY JSON array format:

[
  {
    "title": "Short catchy title",
    "description": "2-3 sentence practical suggestion",
    "impact": "Estimated CO2 reduction",
    "icon": "emoji"
  }
]
`;

    // Generate AI response
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    const responseText = response.text;

    // Extract JSON array
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);

    if (!jsonMatch) {
      throw new Error("Invalid AI response format");
    }

    const suggestions = JSON.parse(jsonMatch[0]);

    res.json({
      suggestions,
      model: "gemini-2.5-flash",
      carbonFootprint
    });

  } catch (error) {

    console.error("getSuggestions error:", error);

    // Fallback suggestions if AI fails
    const fallback = [
      {
        title: "Use Public Transport",
        description: "Switching from car travel to buses or trains significantly reduces transportation emissions.",
        impact: "Save ~1.5 kg CO₂",
        icon: "🚌"
      },
      {
        title: "Reduce Electricity Use",
        description: "Turn off unused appliances and switch to energy-efficient LED lighting to reduce power consumption.",
        impact: "Save ~0.85 kg CO₂ per kWh",
        icon: "💡"
      },
      {
        title: "Eat Plant-Based Meal",
        description: "Replacing one meat meal with a vegetarian option can greatly reduce food-related carbon emissions.",
        impact: "Save ~2 kg CO₂",
        icon: "🥗"
      }
    ];

    res.json({
      suggestions: fallback,
      fallback: true
    });

  }
};

module.exports = { getSuggestions };