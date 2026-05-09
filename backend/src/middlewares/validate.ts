import type { Request, Response, NextFunction } from "express";
import { type ZodType, ZodError } from "zod";
import { BadRequestError } from "@/utils/exceptions";

export const validate = (schema: ZodType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message = error.issues.map(issue => `${issue.path.join(".")}: ${issue.message}`).join(", ");
        return next(new BadRequestError(message));
      }
      next(error);
    }
  };
};
