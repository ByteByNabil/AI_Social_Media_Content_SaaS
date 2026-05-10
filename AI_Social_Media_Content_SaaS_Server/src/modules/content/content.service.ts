import { prisma } from "../../lib/prisma";
import { AppError } from "../../middlewares/errorHandler.middleware";

export const getContentHistory = async (userId: string, page = 1, limit = 20, type?: string) => {
  const skip = (page - 1) * limit;
  const where = { userId, ...(type && { type: type as any }) };

  const [items, total] = await Promise.all([
    prisma.contentGeneration.findMany({
      where, orderBy: { createdAt: "desc" }, skip, take: limit,
    }),
    prisma.contentGeneration.count({ where }),
  ]);
  return { items, total };
};

export const getContentById = async (id: string, userId: string) => {
  const item = await prisma.contentGeneration.findFirst({ where: { id, userId } });
  if (!item) throw new AppError("Content not found", 404);
  return item;
};

export const deleteContent = async (id: string, userId: string) => {
  const item = await prisma.contentGeneration.findFirst({ where: { id, userId } });
  if (!item) throw new AppError("Content not found", 404);
  return prisma.contentGeneration.delete({ where: { id } });
};
