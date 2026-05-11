import { Router } from "express";
import auth, { UserRole } from "../../middlewares/auth.middlewares";
import {
  listUsersController,
  banUserController,
  unbanUserController,
  changeUserRoleController,
  platformStatsController,
  listSubscriptionsController,
  getContentLogsController,
} from "./admin.controller";

const router: Router = Router();

// All admin routes require ADMIN role by default
router.use(auth(UserRole.ADMIN));

router.get("/stats", platformStatsController);
router.get("/users", listUsersController);
router.put("/users/:id/ban", banUserController);
router.put("/users/:id/unban", unbanUserController);
router.put("/users/:id/role", changeUserRoleController);
// Subscriptions read endpoint — also accessible by Manager for their portal
router.get("/subscriptions", auth(UserRole.ADMIN, UserRole.MANAGER), listSubscriptionsController);
router.get("/content-logs", getContentLogsController);

export default router;
