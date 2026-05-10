import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { validate, validateQuery } from "../../middlewares/validate.middleware";
import { checkUsageLimit, requirePlanFeature } from "../../middlewares/usageLimit.middleware";
import { aiLimiter } from "../../middlewares/rateLimiter.middleware";
import {
  generateCaptionController,
  generateBlogController,
  generateHashtagsController,
  rewriteContentController,
  changeToneController,
  generateCalendarController,
  runWorkflowController,
  getHistoryController,
} from "./ai.controller";
import {
  generateCaptionSchema,
  generateBlogSchema,
  generateHashtagsSchema,
  rewriteContentSchema,
  changeToneSchema,
  generateCalendarSchema,
  runWorkflowSchema,
  historyQuerySchema,
} from "./ai.validation";
import { chatRouter } from "./chat/chat.router";

const router: Router = Router();

// All AI routes require auth
router.use(auth());

// AI Chat (streaming) — sub-router
router.use("/chat", chatRouter);

// History
router.get("/history", validateQuery(historyQuerySchema), getHistoryController);

// Generation routes — also check usage limits
router.post(
  "/generate/caption",
  aiLimiter,
  checkUsageLimit,
  validate(generateCaptionSchema),
  generateCaptionController,
);

router.post(
  "/generate/blog",
  aiLimiter,
  checkUsageLimit,
  validate(generateBlogSchema),
  generateBlogController,
);

router.post(
  "/generate/hashtags",
  aiLimiter,
  checkUsageLimit,
  validate(generateHashtagsSchema),
  generateHashtagsController,
);

router.post(
  "/generate/rewrite",
  aiLimiter,
  checkUsageLimit,
  validate(rewriteContentSchema),
  rewriteContentController,
);

router.post(
  "/generate/tone",
  aiLimiter,
  checkUsageLimit,
  validate(changeToneSchema),
  changeToneController,
);

router.post(
  "/generate/calendar",
  aiLimiter,
  requirePlanFeature("canAccessWorkflows"),
  checkUsageLimit,
  validate(generateCalendarSchema),
  generateCalendarController,
);

router.post(
  "/workflow/run",
  aiLimiter,
  requirePlanFeature("canAccessWorkflows"),
  checkUsageLimit,
  validate(runWorkflowSchema),
  runWorkflowController,
);

export default router;
