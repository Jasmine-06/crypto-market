import { PricesService } from "@/modules/prices/services/prices.service";
import { AlertsService } from "@/modules/alerts/services/alerts.service";
import logger from "@/utils/logger";

export async function startPriceWorker() {
  logger.info("👷 Price worker started...");
  
  const FETCH_INTERVAL = 60000; // 60 seconds (1 minute)

  const run = async () => {
    try {
      logger.info("📊 Fetching live prices...");
      await PricesService.fetchAndStorePrices(true);
      await AlertsService.checkAlerts();
      logger.info("✅ Prices and alerts updated successfully");
    } catch (error) {
      logger.error({ error }, "❌ Price worker error");
    }
  };

  // Initial run
  await run();

  // Schedule periodic runs
  setInterval(run, FETCH_INTERVAL);
}
