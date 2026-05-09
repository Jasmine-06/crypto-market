import type { Response, NextFunction } from "express";
import { AlertsService } from "../services/alerts.service";
import { ResponseAdvice } from "@/advices/api-response";
import type { AuthRequest } from "@/middlewares/auth";

export class AlertsController {
  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { coinId, targetPrice, condition } = req.body;
      const alert = await AlertsService.createAlert(req.user.id, coinId, targetPrice, condition);
      res.status(201).json(ResponseAdvice.success(alert, "Alert created successfully"));
    } catch (error) {
      next(error);
    }
  }

  static async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const alerts = await AlertsService.getUserAlerts(req.user.id);
      res.json(ResponseAdvice.success(alerts));
    } catch (error) {
      next(error);
    }
  }
}
