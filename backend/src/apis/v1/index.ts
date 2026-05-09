import { Router } from "express";
import { authRouter } from "@/modules/auth";
import pricesRouter from "@/modules/prices/routers/prices.router";
import alertsRouter from "@/modules/alerts/routers/alerts.router";
import notificationsRouter from "@/modules/notifications/routers/notifications.router";
import adminRouter from "@/modules/admin/routers/admin.router";

const v1Router = Router();

v1Router.use("/auth", authRouter);
v1Router.use("/prices", pricesRouter);
v1Router.use("/alerts", alertsRouter);
v1Router.use("/notifications", notificationsRouter);
v1Router.use("/admin", adminRouter);

// Add other modules here as they are created
// v1Router.use("/users", userRouter);

export default v1Router;
