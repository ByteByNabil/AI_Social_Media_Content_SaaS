import { prisma } from "../../lib/prisma";

export const getMyProfile = async (userId: string) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, name: true, email: true, image: true, role: true,
      createdAt: true, updatedAt: true,
      subscription: { select: { plan: true, status: true, currentPeriodEnd: true, cancelAtPeriodEnd: true } },
    },
  });
};

export const updateMyProfile = async (
  userId: string,
  data: { name?: string; image?: string },
) => {
  return prisma.user.update({
    where: { id: userId },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.image !== undefined && { image: data.image }),
    },
    select: { id: true, name: true, email: true, image: true, role: true, updatedAt: true },
  });
};

export const deleteMyAccount = async (userId: string) => {
  return prisma.user.delete({ where: { id: userId } });
};

export const getUsageStats = async (userId: string) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [totalGenerations, thisMonthGenerations, byType, subscription] = await Promise.all([
    prisma.contentGeneration.count({ where: { userId } }),
    prisma.contentGeneration.count({ where: { userId, createdAt: { gte: startOfMonth } } }),
    prisma.contentGeneration.groupBy({ by: ["type"], where: { userId }, _count: { type: true } }),
    prisma.subscription.findUnique({ where: { userId } }),
  ]);

  return { totalGenerations, thisMonthGenerations, byType, plan: subscription?.plan ?? "FREE" };
};
