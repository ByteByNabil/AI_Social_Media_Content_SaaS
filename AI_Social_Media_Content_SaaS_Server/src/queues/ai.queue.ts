import { Queue } from "bullmq";
import { getRedis } from "../lib/redis";
import logger from "../lib/logger";

let aiQueue: Queue | null = null;

export const getAIQueue = (): Queue | null => {
  const redis = getRedis();
  if (!redis) return null;

  if (!aiQueue) {
    aiQueue = new Queue("ai-jobs", { connection: redis });
    logger.info("✅ AI Queue initialized");
  }

  return aiQueue;
};

export const addAIJob = async (
  type: string,
  userId: string,
  payload: object,
) => {
  const queue = getAIQueue();
  if (!queue) {
    logger.warn("Redis not available — AI job skipped (running synchronously)");
    return null;
  }

  return queue.add(type, { userId, payload }, {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 100,
    removeOnFail: 50,
  });
};
