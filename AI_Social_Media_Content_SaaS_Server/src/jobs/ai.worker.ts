import { Worker } from "bullmq";
import { getRedis } from "../lib/redis";
import { generateCaption, generateBlog } from "../modules/ai/ai.service";
import { emitAIComplete } from "../socket/socket";
import logger from "../lib/logger";

export const startAIWorker = () => {
  // ─── Vercel Guard ──────────────────────────────────────────────────────────
  // Vercel serverless functions cannot host persistent background workers.
  // Jobs can still be enqueued; run this worker on a separate service (Railway/Render).
  if (process.env.VERCEL === "1") {
    logger.warn("Running on Vercel — AI Worker disabled (serverless incompatible)");
    return null;
  }

  const redis = getRedis();
  if (!redis) {
    logger.warn("Redis not available — AI Worker not started");
    return null;
  }

  const worker = new Worker(
    "ai-jobs",
    async (job) => {
      const { userId, payload } = job.data;
      logger.info({ jobId: job.id, type: job.name, userId }, "Processing AI job");

      let result;

      switch (job.name) {
        case "generate-caption":
          result = await generateCaption(userId, payload, payload.plan ?? "FREE");
          break;
        case "generate-blog":
          result = await generateBlog(userId, payload, payload.plan ?? "FREE");
          break;
        default:
          logger.warn({ type: job.name }, "Unknown AI job type");
          return;
      }

      // Notify user via socket
      emitAIComplete(userId, { type: job.name, result });
      logger.info({ jobId: job.id, userId }, "AI job completed");
    },
    { connection: redis, concurrency: 3 },
  );

  worker.on("failed", (job, err) => {
    logger.error({ jobId: job?.id, err }, "AI job failed");
  });

  logger.info("✅ AI Worker started");
  return worker;
};
