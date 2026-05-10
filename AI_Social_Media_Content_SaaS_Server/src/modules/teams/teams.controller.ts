import { Request, Response, NextFunction } from "express";
import { listTeams, createTeam, inviteMember, removeMember, deleteTeam } from "./teams.service";
import { sendSuccess } from "../../utils/response";

export const listTeamsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teams = await listTeams(req.user!.id);
    sendSuccess(res, teams);
  } catch (err) { next(err); }
};

export const createTeamController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const team = await createTeam(req.user!.id, String(req.body.name), req.user!.plan ?? "FREE");
    sendSuccess(res, team, "Team created", 201);
  } catch (err) { next(err); }
};

export const inviteMemberController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const member = await inviteMember(String(req.params.id), req.user!.id, String(req.body.email), req.user!.plan ?? "FREE");
    sendSuccess(res, member, "Member invited", 201);
  } catch (err) { next(err); }
};

export const removeMemberController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await removeMember(String(req.params.id), req.user!.id, String(req.params.memberId));
    sendSuccess(res, null, "Member removed");
  } catch (err) { next(err); }
};

export const deleteTeamController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteTeam(String(req.params.id), req.user!.id);
    sendSuccess(res, null, "Team deleted");
  } catch (err) { next(err); }
};
