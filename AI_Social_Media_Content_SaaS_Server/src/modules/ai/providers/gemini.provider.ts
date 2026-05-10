import { GoogleGenerativeAI } from "@google/generative-ai";
import logger from "../../../lib/logger";

export const getGemini = (): GoogleGenerativeAI => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing GEMINI_API_KEY environment variable.");
  return new GoogleGenerativeAI(apiKey);
};

export const getGeminiModel = (modelName = "gemini-2.5-flash") => {
  return getGemini().getGenerativeModel({ model: modelName });
};

export const generateWithGemini = async (prompt: string, modelName = "gemini-2.5-flash"): Promise<string> => {
  const model = getGeminiModel(modelName);
  logger.debug({ model: modelName }, "Generating with Gemini");
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const streamWithGemini = async (
  prompt: string,
  onChunk: (chunk: string) => void,
  modelName = "gemini-2.5-flash",
): Promise<string> => {
  const model = getGeminiModel(modelName);
  const result = await model.generateContentStream(prompt);
  let fullText = "";
  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    fullText += chunkText;
    onChunk(chunkText);
  }
  return fullText;
};

export const chatWithGemini = async (
  messages: { role: "user" | "model"; parts: { text: string }[] }[],
  systemInstruction?: string,
): Promise<string> => {
  const model = getGeminiModel("gemini-2.5-flash");
  const chat = model.startChat({
    history: messages.slice(0, -1),
    ...(systemInstruction && {
      systemInstruction: { role: "user", parts: [{ text: systemInstruction }] },
    }),
  });
  const lastMessage = messages[messages.length - 1];
  if (!lastMessage) throw new Error("No message provided");
  const result = await chat.sendMessage(lastMessage.parts.map((p) => p.text).join(""));
  return result.response.text();
};

export const streamChatWithGemini = async (
  messages: { role: "user" | "model"; parts: { text: string }[] }[],
  onChunk: (chunk: string) => void,
  systemInstruction?: string,
): Promise<string> => {
  const model = getGeminiModel("gemini-2.5-flash");
  const chat = model.startChat({
    history: messages.slice(0, -1),
    ...(systemInstruction && {
      systemInstruction: { role: "user", parts: [{ text: systemInstruction }] },
    }),
  });
  const lastMessage = messages[messages.length - 1];
  if (!lastMessage) throw new Error("No message provided");
  const result = await chat.sendMessageStream(lastMessage.parts.map((p) => p.text).join(""));
  let fullText = "";
  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    fullText += chunkText;
    onChunk(chunkText);
  }
  return fullText;
};
