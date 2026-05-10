import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { getLinkController, getStatsController } from "./referral.controller";

const router: Router = Router();
router.use(auth());

router.get("/link", getLinkController);
router.get("/stats", getStatsController);

export default router;
