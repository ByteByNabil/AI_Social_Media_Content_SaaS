import { Request, Response, NextFunction } from "express";
import {
  listWorkflows,
  getWorkflowById,
  createWorkflow,
  deleteWorkflow,
  executeWorkflow,
} from "./workflows.service";
import { sendSuccess } from "../../utils/response";

export const listWorkflowsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await listWorkflows(req.user!.id);
    sendSuccess(res, items);
  } catch (err) { next(err); }
};

export const getWorkflowController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const workflow = await getWorkflowById(String(req.params.id), req.user!.id);
    sendSuccess(res, workflow);
  } catch (err) { next(err); }
};

export const createWorkflowController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const workflow = await createWorkflow(req.user!.id, req.body);
    sendSuccess(res, workflow, "Workflow created", 201);
  } catch (err) { next(err); }
};

export const deleteWorkflowController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteWorkflow(String(req.params.id), req.user!.id);
    sendSuccess(res, null, "Workflow deleted");
  } catch (err) { next(err); }
};

export const executeWorkflowController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await executeWorkflow(
      String(req.params.id),
      req.user!.id,
      req.user!.plan ?? "FREE",
      req.body,
    );
    sendSuccess(res, result, "Workflow executed successfully");
  } catch (err) { next(err); }
};
