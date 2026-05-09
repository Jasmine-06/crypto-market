import express from "express";
import { createServer } from "http";
import cors from "cors";
import "dotenv/config";
import v1Router from "@/apis/v1";
import { errorHandler } from "@/middlewares/error-handler";
import logger from "@/utils/logger";
import { initSocket } from "@/utils/socket";
import { startPriceWorker } from "@/workers/price.worker";
import { seedDemoUser } from "@/db/seed";

const app = express();
const port = process.env.PORT || 4000;

// Global Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1", v1Router);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handling middleware (must be last)
app.use(errorHandler);

const httpServer = createServer(app);
initSocket(httpServer);

httpServer.listen(port, async () => {
  logger.info(`🚀 Backend running at http://localhost:${port}`);
  
  // Seed demo user
  await seedDemoUser();
  
  // Start background worker
  startPriceWorker().catch(err => {
    logger.error({ err }, "Failed to start price worker");
  });
});
