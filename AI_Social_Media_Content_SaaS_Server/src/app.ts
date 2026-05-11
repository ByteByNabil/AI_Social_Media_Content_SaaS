declare const require: any;

import "dotenv/config";
import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { getAuth } from "./lib/auth";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { globalLimiter } from "./middlewares/rateLimiter.middleware";

// ─── Dummy Requires for Vercel Bundler ────────────────────────────────────────
try {
  if (false) {
    require("better-auth/node");
  }
} catch (e) {}

// Route imports
import authRoutes from "./modules/auth/auth.router";
import aiRoutes from "./modules/ai/ai.router";
import billingRoutes from "./modules/billing/billing.router";
import userRoutes from "./modules/users/users.router";
import templateRoutes from "./modules/templates/templates.router";
import contentRoutes from "./modules/content/content.router";
import analyticsRoutes from "./modules/analytics/analytics.router";
import workflowRoutes from "./modules/workflows/workflows.router";
import teamRoutes from "./modules/teams/teams.router";
import notificationRoutes from "./modules/notifications/notifications.router";
import referralRoutes from "./modules/referral/referral.router";
import adminRoutes from "./modules/admin/admin.router";
import managerRoutes from "./modules/admin/manager.router";
import { stripeWebhook } from "./modules/billing/webhook.controller";

// ─── App ───────────────────────────────────────────────────────────────────────

const app: Application = express();

import { prisma } from "./lib/prisma";

app.get("/api/debug-env", async (req, res) => {
  let dbStatus = "unknown";
  let dbError = null;
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = "connected";
  } catch (err: any) {
    dbStatus = "error";
    dbError = err.message;
  }

  res.json({
    has_DATABASE_URL: !!process.env.DATABASE_URL,
    has_BETTER_AUTH_SECRET: !!process.env.BETTER_AUTH_SECRET,
    has_BETTER_AUTH_URL: !!process.env.BETTER_AUTH_URL,
    has_GOOGLE_CLIENT_ID: !!process.env.GOOGLE_CLIENT_ID,
    has_GOOGLE_CLIENT_SECRET: !!process.env.GOOGLE_CLIENT_SECRET,
    has_APP_URL: !!process.env.APP_URL,
    has_CLIENT_URL: !!process.env.CLIENT_URL,
    node_env: process.env.NODE_ENV,
    db_status: dbStatus,
    db_error: dbError
  });
});


// ─── Stripe webhook — MUST come before json() middleware ──────────────────────
app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook,
);

// ─── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.APP_URL ?? "http://localhost:3000",
  process.env.CLIENT_URL ?? "http://localhost:3000",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: origin ${origin} not allowed`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
  }),
);

// ─── Security + Parsing ───────────────────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// ─── Global rate limiter ──────────────────────────────────────────────────────
app.use(globalLimiter);

// ─── Better-auth handler (handles /api/auth/* internally) ────────────────────
app.all("/api/auth/*splat", async (req, res) => {
  const auth = await getAuth();
  // Better-auth/node handler
  const { toNodeHandler } = await (new Function('return import("better-auth/node")')() as Promise<typeof import("better-auth/node")>);
  return toNodeHandler(auth)(req, res);
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/users", userRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/workflows", workflowRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/referrals", referralRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/manager", managerRoutes);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "AI Social Media Content SaaS API is running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

export default app;
