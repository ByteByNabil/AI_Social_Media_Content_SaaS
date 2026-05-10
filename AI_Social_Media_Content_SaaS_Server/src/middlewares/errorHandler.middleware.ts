import { Request, Response, NextFunction } from "express";
import logger from "../lib/logger";

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof AppError) {
    logger.warn({ err, path: req.path, method: req.method }, "Operational error");
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Prisma unique constraint violation
  if ((err as any).code === "P2002") {
    logger.warn({ err }, "Prisma unique constraint violation");
    return res.status(409).json({
      success: false,
      message: "A record with this value already exists.",
    });
  }

  // Prisma not found
  if ((err as any).code === "P2025") {
    return res.status(404).json({
      success: false,
      message: "Record not found.",
    });
  }

  logger.error({ err, path: req.path, method: req.method }, "Unhandled error");

  return res.status(500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
};
