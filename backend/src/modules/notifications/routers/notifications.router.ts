import { Router } from "express";
import { NotificationsService } from "../services/notifications.service";
import { ResponseAdvice } from "@/advices/api-response";
import { authenticate } from "@/middlewares/auth";
import type { AuthRequest } from "@/middlewares/auth";

const router = Router();

router.get("/", authenticate, async (req: AuthRequest, res, next) => {
  try {
    const result = await NotificationsService.getNotifications(req.user.id);
    res.json(ResponseAdvice.success(result, "Notifications fetched successfully"));
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/read", authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== 'string') throw new Error("Valid ID is required");
    const result = await NotificationsService.markRead(id);
    res.json(ResponseAdvice.success(result, "Notification marked as read"));
  } catch (error) {
    next(error);
  }
});

router.post("/read-all", authenticate, async (req: AuthRequest, res, next) => {
  try {
    const result = await NotificationsService.markAllRead(req.user.id);
    res.json(ResponseAdvice.success(result, "All notifications marked as read"));
  } catch (error) {
    next(error);
  }
});

export default router;
