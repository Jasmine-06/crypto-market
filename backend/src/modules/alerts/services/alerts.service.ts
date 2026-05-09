import { AlertsRepository } from "../repositories/alerts.repository";
import { PricesService } from "@/modules/prices/services/prices.service";
import { NotificationsService } from "@/modules/notifications/services/notifications.service";
import { notifyUser } from "@/utils/socket";
import logger from "@/utils/logger";

export class AlertsService {
  static async createAlert(userId: string, coinId: string, targetPrice: number, condition: "above" | "below") {
    return await AlertsRepository.create({
      userId,
      coinId,
      targetPrice,
      condition,
    });
  }

  static async getUserAlerts(userId: string) {
    return await AlertsRepository.findByUserId(userId);
  }

  static async checkAlerts() {
    const activeAlerts = await AlertsRepository.findActive();
    const livePrices = await PricesService.getLivePrices();
    const priceMap = new Map(livePrices.map(p => [p.id, p.currentPrice]));

    for (const alert of activeAlerts) {
      const currentPrice = priceMap.get(alert.coinId);
      if (!currentPrice) continue;

      let triggered = false;
      if (alert.condition === "above" && currentPrice >= alert.targetPrice) {
        triggered = true;
      } else if (alert.condition === "below" && currentPrice <= alert.targetPrice) {
        triggered = true;
      }

      if (triggered) {
        logger.info({ userId: alert.userId, coinId: alert.coinId, condition: alert.condition, targetPrice: alert.targetPrice }, "🔔 Alert triggered");
        await AlertsRepository.updateStatus(alert.id, false, new Date());
        
        // Persist notification
        await NotificationsService.createNotification(
          alert.userId,
          "alert_triggered",
          `${alert.coinId.toUpperCase()} Target Hit`,
          `Price hit $${alert.targetPrice} (${alert.condition})`,
          { alertId: alert.id, coinId: alert.coinId, targetPrice: alert.targetPrice }
        );

        notifyUser(alert.userId, {
          id: alert.id,
          coinId: alert.coinId,
          condition: alert.condition,
          targetPrice: alert.targetPrice,
          triggeredAt: new Date(),
        });
      }
    }
  }
}
