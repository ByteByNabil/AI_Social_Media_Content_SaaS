import { NextFunction, Request, Response } from "express";
import { getAuth } from "../lib/auth";
import { prisma } from "../lib/prisma";

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
  MANAGER = "MANAGER",
}

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        name: string;
        role: string;
        emailVerified: boolean;
        plan?: string;
      };
    }
  }
}

const auth = (...roles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const betterAuth = await getAuth();
      const session = await betterAuth.api.getSession({ headers: req.headers as any });

      if (!session) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }

      if ((session.user as any).status === "SUSPENDED") {
        return res.status(403).json({ success: false, message: "Account suspended" });
      }

      // Read the real plan from the Subscription table (user model has no plan field)
      const subscription = await prisma.subscription.findUnique({
        where: { userId: session.user.id },
        select: { plan: true },
      });

      req.user = {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
        role: (session.user as any).role as string ?? "USER",
        emailVerified: session.user.emailVerified,
        plan: (subscription?.plan as string) ?? "FREE",
      };

      if (roles.length && !roles.includes(req.user.role as UserRole)) {
        return res.status(403).json({ success: false, message: "Forbidden — insufficient permissions" });
      }

      next();
    } catch (err) {
      next(err);
    }
  };
};

export default auth;
