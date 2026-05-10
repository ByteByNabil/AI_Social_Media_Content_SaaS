import { Queue } from "bullmq";
import { getRedis } from "../lib/redis";
import logger from "../lib/logger";

let emailQueue: Queue | null = null;

export const getEmailQueue = (): Queue | null => {
  const redis = getRedis();
  if (!redis) return null;

  if (!emailQueue) {
    emailQueue = new Queue("email-jobs", { connection: redis });
    logger.info("✅ Email Queue initialized");
  }

  return emailQueue;
};

export const addEmailJob = async (
  type: "welcome" | "notification" | "trial_reminder" | "upgrade_cta",
  to: string,
  payload: object,
) => {
  const queue = getEmailQueue();
  if (!queue) return null;

  return queue.add(type, { to, payload }, {
    attempts: 3,
    backoff: { type: "exponential", delay: 5000 },
    removeOnComplete: 50,
    removeOnFail: 20,
  });
};
