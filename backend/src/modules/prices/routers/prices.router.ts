import { Router } from "express";
import { PricesController } from "../controllers/prices.controller";

const router = Router();

router.get("/live", PricesController.getLive);
router.get("/history/:coinId", PricesController.getHistory);

export default router;
