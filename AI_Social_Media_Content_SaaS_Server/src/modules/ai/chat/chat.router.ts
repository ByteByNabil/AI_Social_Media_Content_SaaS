import { Router } from "express";
import {
  listChatsController,
  createChatController,
  getChatController,
  deleteChatController,
  streamMessageController,
} from "./chat.controller";

export const chatRouter: Router = Router();

chatRouter.get("/", listChatsController);
chatRouter.post("/", createChatController);
chatRouter.get("/:chatId", getChatController);
chatRouter.delete("/:chatId", deleteChatController);
chatRouter.post("/:chatId/message", streamMessageController);
