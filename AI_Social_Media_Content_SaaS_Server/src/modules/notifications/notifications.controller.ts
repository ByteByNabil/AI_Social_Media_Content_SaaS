import { Request, Response, NextFunction } from "express";
import {
  listNotifications,
  markNotificationRead,
  markAllRead,
  deleteNotification,
} from "./notifications.service";
import { sendSuccess } from "../../utils/response";

export const listController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { items, total, unreadCount } = await listNotifications(req.user!.id, page, limit);
    res.json({
      success: true,
      data: items,
      unreadCount,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) { next(err); }
};

export const markReadController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await markNotificationRead(String(req.params.id), req.user!.id);
    sendSuccess(res, null, "Notification marked as read");
  } catch (err) { next(err); }
};

export const markAllReadController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await markAllRead(req.user!.id);
    sendSuccess(res, null, "All notifications marked as read");
  } catch (err) { next(err); }
};

export const deleteController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteNotification(String(req.params.id), req.user!.id);
    sendSuccess(res, null, "Notification deleted");
  } catch (err) { next(err); }
};
