import { prisma } from "../../lib/prisma";
import { getCachedDashboard, setCachedDashboard } from "../../cache/ai.cache";

export const getDashboardStats = async (userId: string, period: Period = "30d") => {
  const cacheKey = `${userId}-dash-${period}`;
  const cached = await getCachedDashboard(cacheKey);
  if (cached) return JSON.parse(cached);

  const now = new Date();
  
  // Calculate period boundaries
  const since = new Date(now);
  const prevSince = new Date(now);
  
  if (period === "24h") {
    since.setHours(since.getHours() - 24);
    prevSince.setHours(prevSince.getHours() - 48);
  } else if (period === "7d") {
    since.setDate(since.getDate() - 7);
    prevSince.setDate(prevSince.getDate() - 14);
  } else if (period === "30d") {
    since.setDate(since.getDate() - 30);
    prevSince.setDate(prevSince.getDate() - 60);
  } else if (period === "90d") {
    since.setDate(since.getDate() - 90);
    prevSince.setDate(prevSince.getDate() - 180);
  }

  const [
    totalGenerations, // in period
    lastPeriodGenerations, // in previous period
    totalTemplates, // in period
    totalChats, // in period
    recentActivity,
    generationsByType, // in period
    subscription,
    allGenerations, // in period
    allChats, // in period
  ] = await Promise.all([
    prisma.contentGeneration.count({ where: { userId, createdAt: { gte: since } } }),
    prisma.contentGeneration.count({ where: { userId, createdAt: { gte: prevSince, lt: since } } }),
    prisma.template.count({ where: { userId, createdAt: { gte: since } } }),
    prisma.aIChat.count({ where: { userId, createdAt: { gte: since } } }),
    prisma.contentGeneration.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, type: true, platform: true, createdAt: true, prompt: true },
    }),
    prisma.contentGeneration.groupBy({
      by: ["type"],
      where: { userId, createdAt: { gte: since } },
      _count: { type: true },
      orderBy: { _count: { type: "desc" } },
    }),
    prisma.subscription.findUnique({ where: { userId } }),
    prisma.contentGeneration.findMany({
      where: { userId, createdAt: { gte: since } },
      select: { result: true },
    }),
    prisma.aIChat.findMany({
      where: { userId, createdAt: { gte: since } },
      select: { messages: true },
    }),
  ]);

  const growthRate =
    lastPeriodGenerations > 0
      ? Math.round(((totalGenerations - lastPeriodGenerations) / lastPeriodGenerations) * 100)
      : (totalGenerations > 0 ? 100 : 0);

  // Count words from AI chat assistant responses in this period
  let chatWordsGenerated = 0;
  for (const chat of allChats) {
    const messages = (chat.messages as Array<{ role: string; content: string }>) ?? [];
    for (const msg of messages) {
      if (msg.role === "assistant" && msg.content) {
        chatWordsGenerated += msg.content.trim().split(/\s+/).filter(Boolean).length;
      }
    }
  }

  // Count words from generator results in this period
  let generatorWordsGenerated = 0;
  for (const gen of allGenerations) {
    if (gen.result) {
      generatorWordsGenerated += gen.result.trim().split(/\s+/).filter(Boolean).length;
    }
  }

  const totalWordsGenerated = chatWordsGenerated + generatorWordsGenerated;

  // Determine trial info
  const trialEndsAt = subscription?.trialEndsAt ?? null;
  const trialDaysLeft = trialEndsAt
    ? Math.max(0, Math.ceil((new Date(trialEndsAt).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
    : null;

  const stats = {
    totalGenerations,
    lastMonthGenerations: lastPeriodGenerations, // keeping key for frontend compatibility
    growthRate,
    totalTemplates,
    totalChats,
    recentActivity,
    generationsByType,
    wordsGenerated: totalWordsGenerated,
    chatWordsGenerated,
    generatorWordsGenerated,
    plan: subscription?.plan ?? "FREE",
    subscriptionStatus: subscription?.status ?? "active",
    currentPeriodEnd: subscription?.currentPeriodEnd ?? null,
    trialEndsAt,
    trialDaysLeft,
  };

  await setCachedDashboard(cacheKey, stats);
  return stats;
};


type Period = "24h" | "7d" | "30d" | "90d";

export const getDetailedUsageStats = async (userId: string, period: Period = "30d") => {
  const now = new Date();
  const isHourly = period === "24h";

  // Determine the 'since' cutoff
  const since = new Date(now);
  if (period === "24h") since.setHours(since.getHours() - 24);
  else if (period === "7d") since.setDate(since.getDate() - 7);
  else if (period === "30d") since.setDate(since.getDate() - 30);
  else if (period === "90d") since.setDate(since.getDate() - 90);

  const generations = await prisma.contentGeneration.findMany({
    where: { userId, createdAt: { gte: since } },
    select: { createdAt: true, type: true, tokensUsed: true, platform: true },
    orderBy: { createdAt: "asc" },
  });

  let totalTokens = 0;

  if (isHourly) {
    // ── Hourly buckets for last 24 hours ─────────────────────────────────────
    // Build 24 slots: "YYYY-MM-DDTHH" format
    const byHour: Record<string, number> = {};

    // Pre-fill all 24 hours with 0
    for (let h = 23; h >= 0; h--) {
      const d = new Date(now);
      d.setHours(d.getHours() - h, 0, 0, 0);
      const key = `${d.toISOString().slice(0, 13)}`; // "YYYY-MM-DDTHH"
      byHour[key] = 0;
    }

    for (const gen of generations) {
      const key = gen.createdAt.toISOString().slice(0, 13);
      byHour[key] = (byHour[key] ?? 0) + 1;
      totalTokens += gen.tokensUsed ?? 0;
    }

    const dailyData = Object.entries(byHour)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count }));

    return { dailyData, totalTokens, totalInPeriod: generations.length, period, groupBy: "hour" };

  } else {
    // ── Daily buckets ─────────────────────────────────────────────────────────
    const days = period === "7d" ? 7 : period === "30d" ? 30 : 90;
    const byDay: Record<string, number> = {};

    // Pre-fill all days with 0 so chart has no gaps
    for (let d = days - 1; d >= 0; d--) {
      const date = new Date(now);
      date.setDate(date.getDate() - d);
      const key = date.toISOString().split("T")[0]!;
      byDay[key] = 0;
    }

    for (const gen of generations) {
      const key = gen.createdAt.toISOString().split("T")[0]!;
      if (key in byDay) byDay[key] = (byDay[key] ?? 0) + 1;
      totalTokens += gen.tokensUsed ?? 0;
    }

    const dailyData = Object.entries(byDay)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count }));

    return { dailyData, totalTokens, totalInPeriod: generations.length, period, groupBy: "day" };
  }
};
