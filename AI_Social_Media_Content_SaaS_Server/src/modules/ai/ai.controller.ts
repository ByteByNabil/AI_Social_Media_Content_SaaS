import { Request, Response, NextFunction } from "express";
import {
  generateCaption,
  generateBlog,
  generateHashtags,
  rewriteContent,
  changeTone,
  generateCalendar,
  runWorkflow,
  getContentHistory,
} from "./ai.service";
import { sendSuccess, sendError, sendPaginated } from "../../utils/response";

// ─── Caption ──────────────────────────────────────────────────────────────────

export const generateCaptionController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await generateCaption(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Caption generated successfully");
  } catch (err) {
    next(err);
  }
};

// ─── Blog ─────────────────────────────────────────────────────────────────────

export const generateBlogController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await generateBlog(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Blog generated successfully");
  } catch (err) {
    next(err);
  }
};

// ─── Hashtags ─────────────────────────────────────────────────────────────────

export const generateHashtagsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await generateHashtags(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Hashtags generated successfully");
  } catch (err) {
    next(err);
  }
};

// ─── Rewrite ──────────────────────────────────────────────────────────────────

export const rewriteContentController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await rewriteContent(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Content rewritten successfully");
  } catch (err) {
    next(err);
  }
};

// ─── Tone ─────────────────────────────────────────────────────────────────────

export const changeToneController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await changeTone(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Tone changed successfully");
  } catch (err) {
    next(err);
  }
};

// ─── Calendar ─────────────────────────────────────────────────────────────────

export const generateCalendarController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await generateCalendar(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Content calendar generated successfully");
  } catch (err) {
    next(err);
  }
};

// ─── Workflow ─────────────────────────────────────────────────────────────────

export const runWorkflowController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await runWorkflow(req.user!.id, req.body, req.user!.plan);
    sendSuccess(res, result, "Workflow completed successfully");
  } catch (err) {
    next(err);
  }
};

// ─── History ──────────────────────────────────────────────────────────────────

export const getHistoryController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Number(req.query["page"] ?? 1);
    const limit = Number(req.query["limit"] ?? 20);
    const type = req.query["type"] as string | undefined;

    const { items, total } = await getContentHistory(
      req.user!.id,
      page,
      limit,
      type,
    );
    sendPaginated(res, items, total, page, limit, "Content history fetched");
  } catch (err) {
    next(err);
  }
};
