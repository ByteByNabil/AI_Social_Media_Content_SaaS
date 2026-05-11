import { prisma } from "../../lib/prisma";

export const listAllUsers = async (page = 1, limit = 20, search?: string) => {
  const skip = (page - 1) * limit;
  const where = search
    ? { OR: [{ email: { contains: search, mode: "insensitive" as const } }, { name: { contains: search, mode: "insensitive" as const } }] }
    : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true, name: true, email: true, image: true, role: true,
        createdAt: true,
        subscription: { select: { plan: true, status: true } },
        _count: { select: { contents: true } },
      },
    }),
    prisma.user.count({ where }),
  ]);
  return { users, total };
};

export const banUser = async (userId: string) => {
  return prisma.user.update({ where: { id: userId }, data: { status: "SUSPENDED" } });
};

export const unbanUser = async (userId: string) => {
  return prisma.user.update({ where: { id: userId }, data: { status: "ACTIVE" } });
};

export const getPlatformStats = async () => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const [
    totalUsers,
    newUsersThisMonth,
    totalGenerations,
    generationsThisMonth,
    subscriptionsByPlan,
    activeSubscriptions,
    recentSignups,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.contentGeneration.count(),
    prisma.contentGeneration.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.subscription.groupBy({ by: ["plan"], _count: { plan: true } }),
    prisma.subscription.count({ where: { status: "active" } }),
    prisma.user.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, createdAt: true },
    }),
  ]);

  const planCounts = subscriptionsByPlan.reduce((acc, s) => {
    acc[s.plan] = s._count.plan;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalUsers,
    newUsersThisMonth,
    totalGenerations,
    generationsThisMonth,
    planCounts,
    activeSubscriptions,
    recentSignups,
  };
};

export const listAllSubscriptions = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  const [subscriptions, total] = await Promise.all([
    prisma.subscription.findMany({
      skip, take: limit,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { id: true, name: true, email: true } } },
    }),
    prisma.subscription.count(),
  ]);
  return { subscriptions, total };
};

export const changeUserRole = async (userId: string, newRole: "ADMIN" | "MANAGER" | "USER") => {
  return prisma.user.update({ where: { id: userId }, data: { role: newRole } });
};

export const getGlobalContentLogs = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  const [logs, total] = await Promise.all([
    prisma.contentGeneration.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    }),
    prisma.contentGeneration.count(),
  ]);
  return { logs, total };
};
