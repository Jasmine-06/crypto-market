import "dotenv/config";
import { startPriceWorker } from "./workers/price.worker";
import logger from "./utils/logger";

startPriceWorker().catch(err => {
  logger.error({ err }, "Fatal worker error");
  process.exit(1);
});
