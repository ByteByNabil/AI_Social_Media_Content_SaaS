import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { createCheckoutController, createPortalController, getSubscriptionController, verifySessionController } from "./billing.controller";

const router: Router = Router();

router.use(auth());

router.get("/subscription", getSubscriptionController);
router.post("/create-checkout", createCheckoutController);
router.post("/create-portal", createPortalController);
router.post("/verify-session", verifySessionController);

export default router;
