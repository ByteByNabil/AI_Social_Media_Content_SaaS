import { Router } from "express";
import auth, { UserRole } from "../../middlewares/auth.middlewares";
import { listUsersController, banUserController, unbanUserController, platformStatsController, listSubscriptionsController } from "./admin.controller";

const router: Router = Router();

// All admin routes require ADMIN role
router.use(auth(UserRole.ADMIN));

router.get("/stats", platformStatsController);
router.get("/users", listUsersController);
router.put("/users/:id/ban", banUserController);
router.put("/users/:id/unban", unbanUserController);
router.get("/subscriptions", listSubscriptionsController);

export default router;
