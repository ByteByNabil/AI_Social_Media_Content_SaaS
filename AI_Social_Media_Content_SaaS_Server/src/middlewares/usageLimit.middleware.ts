import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";
import { PLAN_LIMITS, PlanName } from "../constants/plans";
import { AppError } from "./errorHandler.middleware";

/**
 * Middleware to check if the user has remaining AI generation quota for the current month.
 */
export const checkUsageLimit = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) return next(new AppError("Unauthorized", 401));

    // Get user subscription plan
    const subscription = await prisma.subscription.findUnique({
      where: { userId },
    });

    const plan = (subscription?.plan ?? "FREE") as PlanName;
    const limits = PLAN_LIMITS[plan];

    // -1 means unlimited
    if (limits.generationsPerMonth === -1) return next();

    // Count this month's generations
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const usageCount = await prisma.contentGeneration.count({
      where: {
        userId,
        createdAt: { gte: startOfMonth },
      },
    });

    if (usageCount >= limits.generationsPerMonth) {
      return next(
        new AppError(
          `You have reached your monthly limit of ${limits.generationsPerMonth} AI generations. Upgrade your plan to continue.`,
          429,
        ),
      );
    }

    // Attach plan to request for downstream use
    req.user!.plan = plan;
    next();
  } catch (err) {
    next(err);
  }
};

/**
 * Checks if user's plan allows access to a specific feature.
 */
export const requirePlanFeature =
  (feature: keyof (typeof PLAN_LIMITS)["FREE"]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) return next(new AppError("Unauthorized", 401));

      const subscription = await prisma.subscription.findUnique({
        where: { userId },
      });

      const plan = (subscription?.plan ?? "FREE") as PlanName;
      const limits = PLAN_LIMITS[plan];
      const allowed = limits[feature];

      if (!allowed) {
        return next(
          new AppError(
            `This feature requires a higher plan. Please upgrade to access ${String(feature)}.`,
            403,
          ),
        );
      }

      req.user!.plan = plan;
      next();
    } catch (err) {
      next(err);
    }
  };
