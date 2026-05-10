import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { requirePlanFeature } from "../../middlewares/usageLimit.middleware";
import { listWorkflowsController, getWorkflowController, createWorkflowController, deleteWorkflowController, executeWorkflowController } from "./workflows.controller";

const router: Router = Router();

router.use(auth(), requirePlanFeature("canAccessWorkflows"));

router.get("/", listWorkflowsController);
router.get("/:id", getWorkflowController);
router.post("/", createWorkflowController);
router.delete("/:id", deleteWorkflowController);
router.post("/:id/run", executeWorkflowController);

export default router;
