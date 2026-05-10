import { Worker } from "bullmq";
import nodemailer from "nodemailer";
import { getRedis } from "../lib/redis";
import logger from "../lib/logger";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: { user: process.env.APP_USER, pass: process.env.APP_PASS },
});

export const startEmailWorker = () => {
  // ─── Vercel Guard ──────────────────────────────────────────────────────────
  // Vercel serverless functions cannot host persistent background workers.
  // Jobs can still be enqueued; run this worker on a separate service (Railway/Render).
  if (process.env.VERCEL === "1") {
    logger.warn("Running on Vercel — Email Worker disabled (serverless incompatible)");
    return null;
  }

  const redis = getRedis();
  if (!redis) {
    logger.warn("Redis not available — Email Worker not started");
    return null;
  }

  const worker = new Worker(
    "email-jobs",
    async (job) => {
      const { to, payload } = job.data;
      logger.info({ jobId: job.id, type: job.name, to }, "Processing email job");

      let subject = "";
      let html = "";

      switch (job.name) {
        case "welcome":
          subject = `🎉 Welcome to AI Social Media Content SaaS, ${payload.name}!`;
          html = `<h1>Welcome aboard, ${payload.name}!</h1><p>Start generating amazing content with AI. Your journey begins now.</p>`;
          break;
        case "trial_reminder":
          subject = "⏰ Your free trial ends in 2 days";
          html = `<h1>Don't lose access!</h1><p>Your trial ends soon. Upgrade now to keep generating unlimited content.</p>`;
          break;
        case "upgrade_cta":
          subject = "🚀 Unlock unlimited AI content generation";
          html = `<h1>You've hit your free tier limit!</h1><p>Upgrade to PRO for unlimited generations, analytics, and team collaboration.</p>`;
          break;
        default:
          subject = payload.subject ?? "Notification";
          html = payload.html ?? payload.message ?? "";
      }

      await transporter.sendMail({
        from: `"AI Social Media SaaS" <${process.env.APP_USER}>`,
        to,
        subject,
        html,
      });

      logger.info({ to, type: job.name }, "Email sent");
    },
    { connection: redis, concurrency: 5 },
  );

  worker.on("failed", (job, err) => {
    logger.error({ jobId: job?.id, err }, "Email job failed");
  });

  logger.info("✅ Email Worker started");
  return worker;
};
