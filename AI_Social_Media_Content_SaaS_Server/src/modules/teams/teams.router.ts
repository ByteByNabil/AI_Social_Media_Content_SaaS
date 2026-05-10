import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import { listTeamsController, createTeamController, inviteMemberController, removeMemberController, deleteTeamController } from "./teams.controller";

const router: Router = Router();
router.use(auth());

router.get("/", listTeamsController);
router.post("/", createTeamController);
router.post("/:id/invite", inviteMemberController);
router.delete("/:id/members/:memberId", removeMemberController);
router.delete("/:id", deleteTeamController);

export default router;
