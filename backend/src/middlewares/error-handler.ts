import type { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/exceptions";
import { ResponseAdvice } from "@/advices/api-response";
import logger from "@/utils/logger";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";

  if (statusCode >= 500) {
    logger.error({ 
      statusCode, 
      message, 
      stack: err.stack,
      path: req.path,
      method: req.method
    }, "🔴 API Error");
  } else {
    logger.warn({ 
      statusCode, 
      message, 
      path: req.path,
      method: req.method
    }, "⚠️ Client Error");
  }

  res.status(statusCode).json(
    ResponseAdvice.error(message, err.error, statusCode >= 500 ? err.stack : undefined)
  );
};
