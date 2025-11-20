import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found. AI features will be disabled.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getHistoricalFact = async (dateString: string): Promise<string> => {
  const client = getClient();
  if (!client) {
    return "API Key is missing. Cannot fetch historical data.";
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Tell me a brief, interesting, one-sentence historical fact that happened on this date: ${dateString}. Keep it under 30 words. Language: Chinese (Simplified).`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for simple queries to reduce latency
        temperature: 0.7,
      }
    });

    return response.text || "暂无相关历史数据。";
  } catch (error) {
    console.error("Error fetching historical fact:", error);
    return "获取历史数据时出错，请稍后再试。";
  }
};