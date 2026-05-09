import type { Request, Response, NextFunction } from "express";
import { PricesService } from "../services/prices.service";
import { ResponseAdvice } from "@/advices/api-response";

export class PricesController {
  static async getLive(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await PricesService.getLivePrices();
      res.json(ResponseAdvice.success(data));
    } catch (error) {
      next(error);
    }
  }

  static async getHistory(req: Request, res: Response, next: NextFunction) {
    try {
      const { coinId } = req.params;
      const { range } = req.query;
      const data = await PricesService.getHistory(coinId as string, range as string);
      res.json(ResponseAdvice.success(data));
    } catch (error) {
      next(error);
    }
  }
}
