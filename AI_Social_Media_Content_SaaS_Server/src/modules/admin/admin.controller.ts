import { Request, Response, NextFunction } from "express";
import {
  listAllUsers,
  banUser,
  unbanUser,
  getPlatformStats,
  listAllSubscriptions,
  changeUserRole,
  getGlobalContentLogs,
} from "./admin.service";
import { sendSuccess, sendPaginated } from "../../utils/response";

export const listUsersController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const search = req.query["search"] as string | undefined;
    const { users, total } = await listAllUsers(page, limit, search);
    sendPaginated(res, users, total, page, limit, "Users fetched");
  } catch (err) { next(err); }
};

export const banUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await banUser(String(req.params.id));
    sendSuccess(res, user, "User suspended");
  } catch (err) { next(err); }
};

export const unbanUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await unbanUser(String(req.params.id));
    sendSuccess(res, user, "User reactivated");
  } catch (err) { next(err); }
};

export const changeUserRoleController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { role } = req.body;
    const validRoles = ["ADMIN", "MANAGER", "USER"];
    if (!role || !validRoles.includes(role)) {
      res.status(400).json({ success: false, message: "Invalid role. Must be ADMIN, MANAGER, or USER." });
      return;
    }
    const user = await changeUserRole(String(req.params.id), role);
    sendSuccess(res, user, `User role updated to ${role}`);
  } catch (err) { next(err); }
};

export const platformStatsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await getPlatformStats();
    sendSuccess(res, stats, "Platform stats fetched");
  } catch (err) { next(err); }
};

export const listSubscriptionsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { subscriptions, total } = await listAllSubscriptions(page, limit);
    sendPaginated(res, subscriptions, total, page, limit, "Subscriptions fetched");
  } catch (err) { next(err); }
};

export const getContentLogsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const { logs, total } = await getGlobalContentLogs(page, limit);
    sendPaginated(res, logs, total, page, limit, "Content logs fetched");
  } catch (err) { next(err); }
};
