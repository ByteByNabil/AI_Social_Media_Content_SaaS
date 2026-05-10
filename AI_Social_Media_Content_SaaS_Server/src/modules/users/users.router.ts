import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { validate } from "../../middlewares/validate.middleware";
import { updateProfileSchema } from "./users.validation";
import { getMeController, updateMeController, deleteMeController, getUsageStatsController } from "./users.controller";

const router: Router = Router();

router.use(auth());

router.get("/me", getMeController);
router.put("/me", validate(updateProfileSchema), updateMeController);
router.delete("/me", deleteMeController);
router.get("/me/usage", getUsageStatsController);

export default router;
