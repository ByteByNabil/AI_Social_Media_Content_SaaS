import { Request, Response, NextFunction } from "express";
import {
  listAllUsersForManager,
  getManagerOverviewStats,
  getManagerContentLogs,
} from "./manager.service";
import { sendSuccess, sendPaginated } from "../../utils/response";

export const managerStatsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await getManagerOverviewStats();
    sendSuccess(res, stats, "Manager stats fetched");
  } catch (err) { next(err); }
};

export const managerListUsersController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const search = req.query["search"] as string | undefined;
    const { users, total } = await listAllUsersForManager(page, limit, search);
    sendPaginated(res, users, total, page, limit, "Users fetched");
  } catch (err) { next(err); }
};

export const managerContentLogsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 15);
    const { logs, total } = await getManagerContentLogs(page, limit);
    sendPaginated(res, logs, total, page, limit, "Content logs fetched");
  } catch (err) { next(err); }
};
