import { Request, Response, NextFunction } from "express";
import { getMyProfile, updateMyProfile, deleteMyAccount, getUsageStats } from "./users.service";
import { sendSuccess, sendError } from "../../utils/response";

export const getMeController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getMyProfile(req.user!.id);
    if (!user) return sendError(res, "User not found", 404);
    sendSuccess(res, user);
  } catch (err) { next(err); }
};

export const updateMeController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await updateMyProfile(req.user!.id, req.body);
    sendSuccess(res, user, "Profile updated successfully");
  } catch (err) { next(err); }
};

export const deleteMeController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteMyAccount(req.user!.id);
    sendSuccess(res, null, "Account deleted successfully");
  } catch (err) { next(err); }
};

export const getUsageStatsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await getUsageStats(req.user!.id);
    sendSuccess(res, stats);
  } catch (err) { next(err); }
};
