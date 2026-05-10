import { Server as HTTPServer } from "http";
import { Server as SocketServer } from "socket.io";
import { getAuth } from "../lib/auth";
import logger from "../lib/logger";

let io: SocketServer | null = null;

export const initSocket = (httpServer: HTTPServer): SocketServer | null => {
  // ─── Vercel Guard ──────────────────────────────────────────────────────────
  // Vercel serverless functions do not support persistent WebSocket connections.
  // Socket.io requires a long-lived server — skip on Vercel, all emit helpers
  // are already no-ops when io === null.
  if (process.env.VERCEL === "1") {
    logger.warn("Running on Vercel — Socket.io disabled (serverless incompatible)");
    return null;
  }

  io = new SocketServer(httpServer, {
    cors: {
      origin: process.env.APP_URL ?? "http://localhost:3000",
      credentials: true,
    },
  });

  // Auth middleware — validate Better-auth session on socket connect
  io.use(async (socket, next) => {
    try {
      const cookieHeader = socket.handshake.headers.cookie ?? "";
      const betterAuth = await getAuth();
      const session = await betterAuth.api.getSession({
        headers: { cookie: cookieHeader } as any,
      });

      if (!session) return next(new Error("Unauthorized"));

      socket.data["userId"] = session.user.id;
      socket.data["email"] = session.user.email;
      next();
    } catch {
      next(new Error("Auth error"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.data["userId"] as string;
    logger.info({ userId }, "🔌 Socket connected");

    // Join personal room for targeted notifications
    socket.join(`user:${userId}`);

    socket.on("disconnect", () => {
      logger.debug({ userId }, "🔌 Socket disconnected");
    });
  });

  logger.info("✅ Socket.io initialized");
  return io;
};

export const getIO = (): SocketServer => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};

// ─── Emit helpers ──────────────────────────────────────────────────────────────

export const emitToUser = (userId: string, event: string, data: unknown) => {
  if (!io) return;
  io.to(`user:${userId}`).emit(event, data);
};

export const emitNotification = (
  userId: string,
  notification: { title: string; message: string; type?: string },
) => {
  emitToUser(userId, "notification:new", notification);
};

export const emitAIComplete = (userId: string, result: unknown) => {
  emitToUser(userId, "ai:completed", result);
};
