import { prisma } from "../../lib/prisma";
import { AppError } from "../../middlewares/errorHandler.middleware";

export const listNotifications = async (userId: string, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.notification.count({ where: { userId } }),
  ]);
  const unreadCount = await prisma.notification.count({ where: { userId, isRead: false } });
  return { items, total, unreadCount };
};

export const markNotificationRead = async (id: string, userId: string) => {
  const notif = await prisma.notification.findFirst({ where: { id, userId } });
  if (!notif) throw new AppError("Notification not found", 404);
  return prisma.notification.update({ where: { id }, data: { isRead: true } });
};

export const markAllRead = async (userId: string) => {
  return prisma.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
};

export const deleteNotification = async (id: string, userId: string) => {
  const notif = await prisma.notification.findFirst({ where: { id, userId } });
  if (!notif) throw new AppError("Notification not found", 404);
  return prisma.notification.delete({ where: { id } });
};

export const createNotification = async (
  userId: string,
  title: string,
  message: string,
) => {
  return prisma.notification.create({ data: { userId, title, message } });
};
