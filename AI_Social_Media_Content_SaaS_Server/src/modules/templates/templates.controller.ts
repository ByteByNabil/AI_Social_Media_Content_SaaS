import { Request, Response, NextFunction } from "express";
import { listTemplates, getTemplateById, createTemplate, updateTemplate, deleteTemplate } from "./templates.service";
import { sendSuccess, sendPaginated } from "../../utils/response";

export const listTemplatesController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const isPublic = req.query["public"] === "true" ? true : req.query["public"] === "false" ? false : undefined;
    const { items, total } = await listTemplates(req.user!.id, page, limit, isPublic);
    sendPaginated(res, items, total, page, limit, "Templates fetched");
  } catch (err) { next(err); }
};

export const getTemplateController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await getTemplateById(String(req.params.id), req.user!.id);
    sendSuccess(res, template);
  } catch (err) { next(err); }
};

export const createTemplateController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await createTemplate(req.user!.id, req.body);
    sendSuccess(res, template, "Template created", 201);
  } catch (err) { next(err); }
};

export const updateTemplateController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const template = await updateTemplate(String(req.params.id), req.user!.id, req.body);
    sendSuccess(res, template, "Template updated");
  } catch (err) { next(err); }
};

export const deleteTemplateController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteTemplate(String(req.params.id), req.user!.id);
    sendSuccess(res, null, "Template deleted");
  } catch (err) { next(err); }
};
