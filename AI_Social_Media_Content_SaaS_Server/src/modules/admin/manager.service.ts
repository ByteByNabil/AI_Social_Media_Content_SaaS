import { prisma } from "../../lib/prisma";

// Manager can view all users (both ADMIN and USER roles)
export const listAllUsersForManager = async (page = 1, limit = 20, search?: string) => {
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
        id: true, name: true, email: true, image: true, role: true, status: true,
        createdAt: true,
        subscription: { select: { plan: true, status: true } },
        _count: { select: { contents: true } },
      },
    }),
    prisma.user.count({ where }),
  ]);
  return { users, total };
};

export const getManagerOverviewStats = async () => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalUsers,
    totalAdmins,
    totalManagers,
    newUsersThisMonth,
    totalGenerations,
    generationsThisMonth,
    activeSubscriptions,
    recentActivity,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "USER" } }),
    prisma.user.count({ where: { role: "ADMIN" } }),
    prisma.user.count({ where: { role: "MANAGER" } }),
    prisma.user.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.contentGeneration.count(),
    prisma.contentGeneration.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.subscription.count({ where: { status: "active" } }),
    prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    }),
  ]);

  return {
    totalUsers,
    totalAdmins,
    totalManagers,
    newUsersThisMonth,
    totalGenerations,
    generationsThisMonth,
    activeSubscriptions,
    recentActivity,
  };
};

export const getManagerContentLogs = async (page = 1, limit = 15) => {
  const skip = (page - 1) * limit;
  const [logs, total] = await Promise.all([
    prisma.contentGeneration.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { id: true, name: true, email: true, role: true } } },
    }),
    prisma.contentGeneration.count(),
  ]);
  return { logs, total };
};
