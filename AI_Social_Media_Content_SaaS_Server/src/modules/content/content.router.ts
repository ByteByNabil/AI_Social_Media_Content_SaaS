import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { listHistoryController, getContentController, deleteContentController } from "./content.controller";

const router: Router = Router();
router.use(auth());

router.get("/history", listHistoryController);
router.get("/:id", getContentController);
router.delete("/:id", deleteContentController);

export default router;
