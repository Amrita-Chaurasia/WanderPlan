
const express = require("express");
const router = express.Router();

router.post("/generate", async (req, res) => {
  try {
    const { destination, days, budget, preferences } = req.body;

    if (!destination || !days || !budget) {
      return res.status(400).json({
        message: "Destination, days and budget are required",
      });
    }

    if (
      !Number.isInteger(Number(days)) ||
      Number(days) < 1 ||
      Number(days) > 14 ||
      !Number.isFinite(Number(budget)) ||
      Number(budget) <= 0
    ) {
      return res.status(400).json({
        message: "Please enter valid travel days and budget",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "Gemini API key is not configured",
      });
    }

    const { GoogleGenAI } = await import("@google/genai");

   const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
});

    const prompt = `
      Create a detailed ${days}-day travel itinerary for ${destination}.

      Total budget: Rs. ${budget}
      Travel preferences: ${preferences || "General sightseeing"}

      Include:
      1. Day-wise travel plans.
      2. Morning, afternoon and evening activities.
      3. Popular tourist attractions.
      4. Local food recommendations.
      5. Approximate daily expenses.
      6. Useful travel tips.

      Keep the plan practical and beginner-friendly.
      Do not claim that opening hours, prices or availability
      have been verified in real time.
      Keep the total estimated expenses within the given budget.
    `;
let response;

for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    response = await ai.models.generateContent({
    model: "gemini-flash-lite-latest",
      contents: prompt,
    });

    break;
  } catch (error) {
    if (error.status !== 503 || attempt === 3) {
      throw error;
    }

    console.log(`Gemini retry attempt ${attempt}`);

    await new Promise((resolve) =>
      setTimeout(resolve, attempt * 3000)
    );
  }
}

    res.status(200).json({
      message: "Itinerary generated successfully",
      itinerary: response.text,
    });

  } catch (error) {
   console.error("Gemini Error:", error.message);
console.error("Error Status:", error.status);

    res.status(500).json({
      message: "Unable to generate itinerary. Please try again.",
    });
  }
});

module.exports = router;
