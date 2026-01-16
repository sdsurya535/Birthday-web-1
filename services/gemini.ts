
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBirthdayGreetingSuggestion = async (name: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a short, heart-warming, and slightly whimsical birthday message for a digital scrapbook for ${name}. Keep it under 25 words. Use a friendly tone.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    return response.text.trim() || "Wishing you the brightest and most beautiful day ever!";
  } catch (error) {
    console.error("Gemini suggestion failed:", error);
    return "Happy Birthday! Hope your day is filled with love and laughter.";
  }
};
