import { db } from "@/db/connect-db";
import { prices, priceHistory } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import type { CryptoPrice } from "@/adapters/crypto/crypto.adapter";

export class PricesRepository {
  static async updateCurrentPrices(data: CryptoPrice[]) {
    for (const coin of data) {
      await db.insert(prices).values({
        id: coin.id,
        symbol: coin.symbol,
        name: coin.name,
        currentPrice: coin.currentPrice,
        image: coin.image,
        marketCap: coin.marketCap,
        priceChangePercentage24h: coin.priceChangePercentage24h,
        lastUpdated: new Date(coin.lastUpdated),
      }).onConflictDoUpdate({
        target: [prices.id],
        set: {
          currentPrice: coin.currentPrice,
          image: coin.image,
          marketCap: coin.marketCap,
          priceChangePercentage24h: coin.priceChangePercentage24h,
          lastUpdated: new Date(coin.lastUpdated),
        }
      });

      // Save to history
      await db.insert(priceHistory).values({
        coinId: coin.id,
        price: coin.currentPrice,
      });
    }
  }

  static async getLivePrices() {
    return await db.select().from(prices);
  }

  static async getCoinHistory(coinId: string, limit: number = 100) {
    return await db.select()
      .from(priceHistory)
      .where(eq(priceHistory.coinId, coinId))
      .orderBy(sql`${priceHistory.timestamp} DESC`)
      .limit(limit);
  }
}
