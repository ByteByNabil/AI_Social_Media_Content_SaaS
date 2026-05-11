import { Router } from "express";
import auth, { UserRole } from "../../middlewares/auth.middlewares";
import {
  managerStatsController,
  managerListUsersController,
  managerContentLogsController,
} from "./manager.controller";

const router: Router = Router();

// Manager routes — accessible by MANAGER and ADMIN
router.use(auth(UserRole.MANAGER, UserRole.ADMIN));

router.get("/stats", managerStatsController);
router.get("/users", managerListUsersController);
router.get("/content-logs", managerContentLogsController);

export default router;
