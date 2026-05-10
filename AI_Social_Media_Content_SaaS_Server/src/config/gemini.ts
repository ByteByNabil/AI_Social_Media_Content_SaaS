import { GoogleGenerativeAI } from "@google/generative-ai";

let geminiInstance: GoogleGenerativeAI | null = null;

export const getGemini = (): GoogleGenerativeAI => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY environment variable.");
  }

  if (!geminiInstance) {
    geminiInstance = new GoogleGenerativeAI(apiKey);
  }

  return geminiInstance;
};

export const getGeminiModel = (modelName = "gemini-2.0-flash") => {
  return getGemini().getGenerativeModel({ model: modelName });
};
