import { Request, Response, NextFunction } from "express";
import { getReferralLink, getReferralStats } from "./referral.service";
import { sendSuccess } from "../../utils/response";

export const getLinkController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getReferralLink(req.user!.id);
    sendSuccess(res, data);
  } catch (err) { next(err); }
};

export const getStatsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getReferralStats(req.user!.id);
    sendSuccess(res, data);
  } catch (err) { next(err); }
};
