const axios = require('axios');
const fs = require('fs');

const getGeminiInsight = async (fileBuffer, mimeType) => {
  try {
    // Convert buffer to base64
    const base64Data = fileBuffer.toString('base64');

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `You are a medical report analyzer. Analyze this medical report and provide:
1. A simple English summary (2-3 sentences)
2. Roman Urdu summary (2-3 sentences) - use phonetic Urdu
3. List abnormal values with explanation
4. 3-5 questions patient should ask their doctor
5. Foods to avoid
6. Recommended foods
7. Home remedies (if applicable)

Format your response as JSON with keys: summary, summaryUrdu, abnormalValues, doctorQuestions, foodsToAvoid, recommendedFoods, homeRemedies

Always include: "Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi."`,
              },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: base64Data,
                },
              },
            ],
          },
        ],
      }
    );

    const content = response.data.candidates[0].content.parts[0].text;
    
    // Try to parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return {
      summary: content,
      summaryUrdu: content,
      abnormalValues: [],
      doctorQuestions: [],
      foodsToAvoid: [],
      recommendedFoods: [],
      homeRemedies: [],
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to analyze report');
  }
};

module.exports = { getGeminiInsight };