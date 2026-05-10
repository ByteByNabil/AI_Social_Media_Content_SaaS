import { Request, Response, NextFunction } from "express";
import { getDashboardStats, getDetailedUsageStats } from "./analytics.service";
import { sendSuccess } from "../../utils/response";

export const getDashboardController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const period = (req.query["period"] as any) || "30d";
    const stats = await getDashboardStats(req.user!.id, period);
    sendSuccess(res, stats, "Dashboard stats fetched");
  } catch (err) { next(err); }
};

export const getUsageController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const raw = req.query["period"] ?? req.query["days"];
    // Support legacy ?days=N as well as new ?period=24h|7d|30d|90d
    let period: "24h" | "7d" | "30d" | "90d" = "30d";
    if (raw === "24h" || raw === "7d" || raw === "30d" || raw === "90d") {
      period = raw;
    } else if (typeof raw === "string") {
      const n = Number(raw);
      if (n <= 1) period = "24h";
      else if (n <= 7) period = "7d";
      else if (n <= 30) period = "30d";
      else period = "90d";
    }
    const stats = await getDetailedUsageStats(req.user!.id, period);
    sendSuccess(res, stats, "Usage stats fetched");
  } catch (err) { next(err); }
};
