import "dotenv/config";
import http from "http";
import app from "./app";
import { prisma } from "./lib/prisma";
import { getRedis } from "./lib/redis";
import { initSocket } from "./socket/socket";
import { startAIWorker } from "./jobs/ai.worker";
import { startEmailWorker } from "./jobs/email.worker";
import logger from "./lib/logger";

const PORT = process.env.PORT ?? 5000;

async function main() {
  try {
    // ─── Database ──────────────────────────────────────────────────────────
    await prisma.$connect();
    logger.info("✅ Database connected");

    // ─── Redis (optional) ──────────────────────────────────────────────────
    const redis = getRedis();
    if (redis) {
      await redis.connect().catch(() => logger.warn("⚠️ Redis connect failed — continuing without cache"));
    } else {
      logger.warn("⚠️ REDIS_URL not set — running without cache and queues");
    }

    // ─── HTTP Server ───────────────────────────────────────────────────────
    const httpServer = http.createServer(app);

    // ─── Socket.io ────────────────────────────────────────────────────────
    initSocket(httpServer);

    // ─── BullMQ Workers (only if Redis available) ─────────────────────────
    startAIWorker();
    startEmailWorker();

    // ─── Listen ───────────────────────────────────────────────────────────
    httpServer.listen(PORT, () => {
      logger.info(`Server running on http://localhost:${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV ?? "development"}`);
    });

    // ─── Graceful Shutdown ─────────────────────────────────────────────────
    const shutdown = async (signal: string) => {
      logger.info({ signal }, "Shutting down gracefully...");
      httpServer.close(async () => {
        await prisma.$disconnect();
        if (redis) await redis.quit();
        logger.info("✅ Server shut down cleanly");
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    logger.error({ error }, "❌ Failed to start server");
    await prisma.$disconnect();
    process.exit(1);
  }
}

main();
