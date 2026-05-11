import { Request, Response, NextFunction } from "express";
import {
  getOrCreateChat,
  getUserChats,
  getChatById,
  deleteChat,
  streamChatMessage,
} from "./chat.service";
import { sendSuccess, sendError } from "../../../utils/response";

export const listChatsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chats = await getUserChats(req.user!.id);
    sendSuccess(res, chats, "Chats fetched");
  } catch (err) { next(err); }
};

export const createChatController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chat = await getOrCreateChat(req.user!.id);
    sendSuccess(res, chat, "Chat created", 201);
  } catch (err) { next(err); }
};

export const getChatController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chat = await getChatById(req.user!.id, String(req.params.chatId));
    if (!chat) return sendError(res, "Chat not found", 404);
    sendSuccess(res, chat, "Chat fetched");
  } catch (err) { next(err); }
};

export const deleteChatController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteChat(req.user!.id, String(req.params.chatId));
    sendSuccess(res, null, "Chat deleted");
  } catch (err) { next(err); }
};

export const streamMessageController = async (req: Request, res: Response) => {
  const chatId = String(req.params.chatId);
  const { message } = req.body as { message?: string };
  const userId = req.user!.id;
  const plan = req.user!.plan ?? "FREE";

  if (!message || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Message is required" });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  try {
    const title = await streamChatMessage(userId, chatId, message.trim(), plan, (chunk) => {
      (res as any).write(`data: ${JSON.stringify({ chunk })}\n\n`);
    });
    (res as any).write(`data: ${JSON.stringify({ done: true, title })}\n\n`);
    (res as any).end();
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Stream error";
    (res as any).write(`data: ${JSON.stringify({ error: msg })}\n\n`);
    (res as any).end();
  }
};
