import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { requirePlanFeature } from "../../middlewares/usageLimit.middleware";
import { getDashboardController, getUsageController } from "./analytics.controllers";

const router: Router = Router();

router.use(auth());

router.get("/dashboard", getDashboardController);
router.get("/usage", requirePlanFeature("canAccessAnalytics"), getUsageController);

export default router;
