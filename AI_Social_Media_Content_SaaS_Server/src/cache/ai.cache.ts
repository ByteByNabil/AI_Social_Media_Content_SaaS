import { getRedis } from "../lib/redis";
import { hashObject } from "../utils/hash";
import { AI_CACHE_TTL } from "../constants/ai.constants";
import logger from "../lib/logger";

export const getCachedAIResponse = async (
  key: object,
): Promise<string | null> => {
  const redis = getRedis();
  if (!redis) return null;

  try {
    const cacheKey = `ai:${hashObject(key)}`;
    const cached = await redis.get(cacheKey);
    if (cached) {
      logger.debug({ cacheKey }, "AI cache hit");
      return cached;
    }
    return null;
  } catch (err) {
    logger.warn({ err }, "Redis get failed — cache miss");
    return null;
  }
};

export const setCachedAIResponse = async (
  key: object,
  value: string,
): Promise<void> => {
  const redis = getRedis();
  if (!redis) return;

  try {
    const cacheKey = `ai:${hashObject(key)}`;
    await redis.setex(cacheKey, AI_CACHE_TTL, value);
    logger.debug({ cacheKey }, "AI response cached");
  } catch (err) {
    logger.warn({ err }, "Redis set failed");
  }
};

export const invalidateUserCache = async (userId: string): Promise<void> => {
  const redis = getRedis();
  if (!redis) return;

  try {
    const keys = await redis.keys(`dashboard:${userId}:*`);
    if (keys.length > 0) await redis.del(...keys);
  } catch (err) {
    logger.warn({ err }, "Redis invalidate failed");
  }
};

export const getCachedDashboard = async (
  userId: string,
): Promise<string | null> => {
  const redis = getRedis();
  if (!redis) return null;
  try {
    return await redis.get(`dashboard:${userId}:stats`);
  } catch {
    return null;
  }
};

export const setCachedDashboard = async (
  userId: string,
  data: object,
): Promise<void> => {
  const redis = getRedis();
  if (!redis) return;
  try {
    await redis.setex(
      `dashboard:${userId}:stats`,
      60 * 5, // 5 minutes
      JSON.stringify(data),
    );
  } catch {
    // fail silently
  }
};
