import { Request, Response, NextFunction } from "express";
import { getContentHistory, getContentById, deleteContent } from "./content.service";
import { sendSuccess, sendPaginated } from "../../utils/response";

export const listHistoryController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const type = req.query["type"] as string | undefined;
    const { items, total } = await getContentHistory(req.user!.id, page, limit, type);
    sendPaginated(res, items, total, page, limit);
  } catch (err) { next(err); }
};

export const getContentController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await getContentById(String(req.params.id), req.user!.id);
    sendSuccess(res, item);
  } catch (err) { next(err); }
};

export const deleteContentController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteContent(String(req.params.id), req.user!.id);
    sendSuccess(res, null, "Content deleted");
  } catch (err) { next(err); }
};
