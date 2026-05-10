import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { validate } from "../../middlewares/validate.middleware";
import { createTemplateSchema, updateTemplateSchema } from "./templates.validation";
import { listTemplatesController, getTemplateController, createTemplateController, updateTemplateController, deleteTemplateController } from "./templates.controller";

const router: Router = Router();

router.use(auth());

router.get("/", listTemplatesController);
router.get("/:id", getTemplateController);
router.post("/", validate(createTemplateSchema), createTemplateController);
router.put("/:id", validate(updateTemplateSchema), updateTemplateController);
router.delete("/:id", deleteTemplateController);

export default router;
