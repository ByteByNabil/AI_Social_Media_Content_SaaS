import OpenAI from "openai";
import { Response } from "express";
import logger from "../../../lib/logger";

const getOpenAI = () => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY environment variable.");
  return new OpenAI({ apiKey });
};

export const generateWithOpenAI = async (prompt: string, model = "gpt-4o-mini"): Promise<string> => {
  logger.debug({ model }, "Generating with OpenAI");
  const openai = getOpenAI();
  const completion = await openai.chat.completions.create({
    model,
    messages: [{ role: "user", content: prompt }],
  });
  return completion.choices[0]?.message.content ?? "";
};

export const streamWithOpenAI = async (prompt: string, res: Response, model = "gpt-4o-mini"): Promise<string> => {
  const openai = getOpenAI();
  const stream = await openai.chat.completions.create({
    model,
    messages: [{ role: "user", content: prompt }],
    stream: true,
  });
  let fullText = "";
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content ?? "";
    if (delta) {
      fullText += delta;
      (res as any).write(`data: ${JSON.stringify({ chunk: delta })}\n\n`);
    }
  }
  return fullText;
};

export const chatWithOpenAI = async (
  messages: { role: "user" | "assistant" | "system"; content: string }[],
  model = "gpt-4o-mini",
): Promise<string> => {
  const openai = getOpenAI();
  const completion = await openai.chat.completions.create({ model, messages });
  return completion.choices[0]?.message.content ?? "";
};

export const streamChatWithOpenAI = async (
  messages: { role: "user" | "assistant" | "system"; content: string }[],
  onChunk: (chunk: string) => void,
  model = "gpt-4o-mini",
): Promise<string> => {
  const openai = getOpenAI();
  const stream = await openai.chat.completions.create({ model, messages, stream: true });
  let fullText = "";
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content ?? "";
    if (delta) {
      fullText += delta;
      onChunk(delta);
    }
  }
  return fullText;
};
