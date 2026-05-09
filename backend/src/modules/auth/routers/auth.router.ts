import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { authenticate } from "@/middlewares/auth";
import { validate } from "@/middlewares/validate";
import { registerSchema, loginSchema, refreshSchema } from "../schemas/auth.schema";

const router = Router();

router.post("/register", validate(registerSchema), AuthController.register);
router.post("/login", validate(loginSchema), AuthController.login);
router.post("/refresh", validate(refreshSchema), AuthController.refresh);
router.get("/me", authenticate, AuthController.me);

export default router;
