import { prisma } from "../../../lib/prisma";
import { streamChatWithGemini } from "../providers/gemini.provider";
import { streamChatWithOpenAI } from "../providers/openai.provider";
import logger from "../../../lib/logger";

const SYSTEM_INSTRUCTION = `You are an expert AI social media marketing assistant. 
You help users create engaging content, grow their audience, and build their brand online.
You specialize in: Instagram, LinkedIn, Twitter/X, TikTok, YouTube, and Facebook.
Be concise, actionable, and always provide specific examples when possible.`;

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

const CHAT_TITLE_MAX_LENGTH = 48;

const generateChatTitle = (message: string) => {
  const firstLine = message
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find(Boolean) ?? "";

  const cleaned = firstLine
    .replace(/[`*_#>\[\](){}]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "New conversation";

  const title = cleaned.replace(/[.,!?;:]+$/g, "");

  return title.length > CHAT_TITLE_MAX_LENGTH
    ? `${title.slice(0, CHAT_TITLE_MAX_LENGTH - 1).trim()}...`
    : title;
};

const isMissingChatTitle = (title?: string | null) => {
  return !title || title.trim().toLowerCase() === "untitled chat";
};

const getTitleSourceMessage = (messages: ChatMessage[], fallback?: string) => {
  return messages.find((message) => message.role === "user" && message.content.trim())?.content ?? fallback ?? "";
};

const withGeneratedTitle = <T extends { title?: string | null; messages: unknown }>(chat: T) => {
  if (!isMissingChatTitle(chat.title)) return chat;

  const messages = (chat.messages as ChatMessage[]) ?? [];
  return {
    ...chat,
    title: generateChatTitle(getTitleSourceMessage(messages)),
  };
};

export const getOrCreateChat = async (userId: string, chatId?: string) => {
  if (chatId) {
    const chat = await prisma.aIChat.findFirst({ where: { id: chatId, userId } });
    if (chat) return chat;
  }
  return prisma.aIChat.create({ data: { userId, messages: [] } });
};

export const getUserChats = async (userId: string) => {
  const chats = await prisma.aIChat.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 20 });
  return chats.map(withGeneratedTitle);
};

export const getChatById = async (userId: string, chatId: string) => {
  const chat = await prisma.aIChat.findFirst({ where: { id: chatId, userId } });
  return chat ? withGeneratedTitle(chat) : null;
};

export const deleteChat = async (userId: string, chatId: string) => {
  return prisma.aIChat.deleteMany({ where: { id: chatId, userId } });
};

export const streamChatMessage = async (
  userId: string,
  chatId: string,
  userMessage: string,
  plan: string,
  onChunk: (chunk: string) => void,
): Promise<string> => {
  const chat = await prisma.aIChat.findFirst({ where: { id: chatId, userId } });
  if (!chat) throw new Error("Chat not found");

  // Safely cast JSON messages
  const history = (chat.messages as unknown as ChatMessage[]) ?? [];

  const geminiHistory = history.map((msg) => ({
    role: msg.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: msg.content }],
  }));

  geminiHistory.push({ role: "user" as const, parts: [{ text: userMessage }] });

  let fullResponse = "";
  const errors: string[] = [];

  // 1️⃣ Try OpenAI first if key is available (works for all plans)
  if (process.env.OPENAI_API_KEY) {
    try {
      const openAIMessages: { role: "user" | "assistant" | "system"; content: string }[] = [
        { role: "system", content: SYSTEM_INSTRUCTION },
        ...history.map((msg) => ({ role: msg.role as "user" | "assistant", content: msg.content })),
        { role: "user", content: userMessage },
      ];
      fullResponse = await streamChatWithOpenAI(openAIMessages, onChunk);
    } catch (err: any) {
      const msg = err?.message ?? String(err);
      logger.warn({ err: msg }, "Chat: OpenAI failed, falling back to Gemini...");
      errors.push(`OpenAI: ${msg}`);
    }
  }

  // 2️⃣ Fallback to Gemini 2.5 Flash
  if (!fullResponse && process.env.GEMINI_API_KEY) {
    try {
      fullResponse = await streamChatWithGemini(geminiHistory, onChunk, SYSTEM_INSTRUCTION);
    } catch (err: any) {
      const msg = err?.message ?? String(err);
      logger.warn({ err: msg }, "Chat: Gemini 2.5 Flash failed.");
      errors.push(`Gemini: ${msg}`);
    }
  }

  if (!fullResponse) {
    throw new Error(`All AI providers failed for chat.\n${errors.join("\n")}`);
  }

  const updatedHistory: ChatMessage[] = [
    ...history,
    { role: "user", content: userMessage, timestamp: new Date().toISOString() },
    { role: "assistant", content: fullResponse, timestamp: new Date().toISOString() },
  ];

  const title = isMissingChatTitle(chat.title)
    ? generateChatTitle(getTitleSourceMessage(history, userMessage))
    : chat.title!;

  await prisma.aIChat.update({
    where: { id: chatId },
    data: {
      messages: updatedHistory.slice(-50) as any,
      title,
    },
  });

  logger.debug({ chatId, userId }, "Chat message saved");
  return title;
};
