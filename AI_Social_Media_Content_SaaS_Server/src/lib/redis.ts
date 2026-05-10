import "dotenv/config";
import IORedis from "ioredis";
import logger from "./logger";

let redisClient: IORedis | null = null;

export const getRedis = (): IORedis | null => {
  if (!process.env.REDIS_URL) {
    return null;
  }

  if (!redisClient) {
    redisClient = new IORedis(process.env.REDIS_URL, {
      maxRetriesPerRequest: null,
      enableReadyCheck: false,
      lazyConnect: true,
    });

    redisClient.on("connect", () => logger.info("✅ Redis connected"));
    redisClient.on("error", (err) => logger.error({ err }, "❌ Redis error"));
  }

  return redisClient;
};

export const isRedisAvailable = (): boolean => {
  const redis = getRedis();
  return redis !== null && redis.status === "ready";
};
