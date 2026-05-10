import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { listController, markReadController, markAllReadController, deleteController } from "./notifications.controller";

const router: Router = Router();
router.use(auth());

router.get("/", listController);
router.put("/read-all", markAllReadController);
router.put("/:id/read", markReadController);
router.delete("/:id", deleteController);

export default router;
