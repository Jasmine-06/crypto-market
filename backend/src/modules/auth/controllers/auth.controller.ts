import type { Request, Response, NextFunction } from "express";
import { AuthService } from "@/modules/auth/services/auth.service";
import { ResponseAdvice } from "@/advices/api-response";
import type { AuthRequest } from "@/middlewares/auth";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password } = req.body;
      const result = await AuthService.register(name, email, password);
      res.status(201).json(ResponseAdvice.success(result, "User registered successfully"));
    } catch (error) {
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);
      res.json(ResponseAdvice.success(result, "Login successful"));
    } catch (error) {
      next(error);
    }
  }

  static async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      const result = await AuthService.refreshToken(refreshToken);
      res.json(ResponseAdvice.success(result, "Token refreshed successfully"));
    } catch (error) {
      next(error);
    }
  }

  static async me(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await AuthService.getMe(req.user.id);
      res.json(ResponseAdvice.success(user, "User details fetched successfully"));
    } catch (error) {
      next(error);
    }
  }
}
