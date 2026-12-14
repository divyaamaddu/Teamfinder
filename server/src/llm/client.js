import { GoogleGenAI } from "@google/genai";
import { env } from "../config/env.js";

const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

export async function generateJson({ system, prompt }) {
  const response = await ai.models.generateContent({
    model: env.geminiModel,
    contents: prompt,
    config: {
      systemInstruction: system,
      responseMimeType: "application/json",
      temperature: 0,
    },
  });

  return response.text;
}