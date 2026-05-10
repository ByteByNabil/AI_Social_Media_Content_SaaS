import { Request, Response, NextFunction } from "express";
import { createCheckoutSession, createPortalSession, getSubscription, verifySession } from "./billing.service";
import { sendSuccess } from "../../utils/response";

export const createCheckoutController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { plan } = req.body;
    if (!plan || !["PRO", "BUSINESS"].includes(plan)) {
      return res.status(400).json({ success: false, message: "Plan must be PRO or BUSINESS" });
    }
    const data = await createCheckoutSession(req.user!.id, plan);
    sendSuccess(res, data, "Checkout session created");
  } catch (err) { next(err); }
};

export const createPortalController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await createPortalSession(req.user!.id);
    sendSuccess(res, data, "Portal session created");
  } catch (err) { next(err); }
};

export const getSubscriptionController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const sub = await getSubscription(req.user!.id);
    sendSuccess(res, sub);
  } catch (err) { next(err); }
};

export const verifySessionController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { session_id } = req.body;
    if (!session_id) {
      return res.status(400).json({ success: false, message: "Session ID is required" });
    }
    const data = await verifySession(req.user!.id, session_id);
    sendSuccess(res, data, "Session verified successfully");
  } catch (err) { next(err); }
};
