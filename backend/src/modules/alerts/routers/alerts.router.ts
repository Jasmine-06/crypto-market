import { Router } from "express";
import { AlertsController } from "../controllers/alerts.controller";
import { authenticate } from "@/middlewares/auth";
import { validate } from "@/middlewares/validate";
import { createAlertSchema } from "../schemas/alerts.schema";

const router = Router();

router.post("/", authenticate, validate(createAlertSchema), AlertsController.create);
router.get("/", authenticate, AlertsController.list);

export default router;
