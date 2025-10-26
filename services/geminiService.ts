
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateStrategicSummary = async (reportText: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the following report about India's National Strategy 2030, provide a concise, executive-level summary in about 150-200 words. Highlight the core pillars (digitalization, sanitation, health, empowerment), the overarching 'low-cost, high-impact' philosophy, and the key takeaways. Format the output with clear paragraphs for readability. \n\nREPORT:\n\n${reportText}`,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating summary with Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};

export const analyzeSdgContribution = async (pillar: string, sdgs: string, contribution: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Provide a detailed analysis of the following policy pillar from India's National Strategy 2030.
      
      Policy Pillar: "${pillar}"
      Relevant SDGs: "${sdgs}"
      Summary of Contribution: "${contribution}"

      Based on this information, please elaborate on the connection between the policy pillar's actions and the specified Sustainable Development Goals (SDGs). Explain the mechanics of the "low-cost, high-impact" approach in this context and potential second-order effects. Structure your analysis into a few clear paragraphs.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating SDG analysis with Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API for SDG analysis.");
  }
};
