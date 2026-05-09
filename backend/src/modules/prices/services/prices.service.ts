import type { CryptoAdapter } from "@/adapters/crypto/crypto.adapter";
import { PricesRepository } from "../repositories/prices.repository";
import { CoinGeckoAdapter } from "@/adapters/crypto/coingecko.adapter";
import { broadcastPrices } from "@/utils/socket";
import logger from "@/utils/logger";

export class PricesService {
  private static adapter: CryptoAdapter = new CoinGeckoAdapter();
  private static trackedCoins = ["bitcoin", "ethereum", "solana", "cardano", "polkadot", "dogecoin", "ripple", "litecoin", "chainlink", "stellar"];
  private static cache: { data: any, timestamp: number } | null = null;
  private static historyCache: Map<string, { data: any, timestamp: number }> = new Map();
  private static CACHE_TTL = 30000; // 30 seconds
  private static HISTORY_CACHE_TTL = 300000; // 5 minutes

  static setAdapter(newAdapter: CryptoAdapter) {
    this.adapter = newAdapter;
  }

  static async fetchAndStorePrices(force = false) {
    // Check cache
    if (!force && this.cache && (Date.now() - this.cache.timestamp) < this.CACHE_TTL) {
      return this.cache.data;
    }

    try {
      const pricesData = await this.adapter.getPrices(this.trackedCoins);
      await PricesRepository.updateCurrentPrices(pricesData);
      broadcastPrices(pricesData);

      // Update cache
      this.cache = { data: pricesData, timestamp: Date.now() };
      
      return pricesData;
    } catch (error) {
      logger.warn({ error: (error as Error).message }, "⚠️ Failed to fetch live prices, returning last known from DB");
      const lastKnown = await PricesRepository.getLivePrices();
      return lastKnown;
    }
  }

  static async getLivePrices() {
    return await PricesRepository.getLivePrices();
  }

  static async getHistory(coinId: string, range: string = "24H") {
    const cacheKey = `${coinId}-${range}`;
    const cached = this.historyCache.get(cacheKey);
    
    if (cached && (Date.now() - cached.timestamp) < this.HISTORY_CACHE_TTL) {
      logger.info({ coinId, range }, "ℹ️ Using cached history");
      return cached.data;
    }

    const rangeMap: Record<string, number> = {
      "1H": 1,
      "24H": 1,
      "7D": 7,
      "1M": 30,
      "1Y": 365,
    };

    const days = rangeMap[range] || 1;
    
    try {
      const history = await this.adapter.getCoinHistory(coinId, days);
      
      // CoinGecko returns prices as [timestamp, price][]
      const data = history.prices.map((p: [number, number]) => ({
        timestamp: p[0],
        price: p[1],
      }));

      // Update cache
      this.historyCache.set(cacheKey, { data, timestamp: Date.now() });

      return data;
    } catch (error) {
      logger.warn({ coinId, range, error: (error as Error).message }, "⚠️ External API failed, falling back to local DB");
      
      // Fallback: Get whatever history we have in our DB
      const localHistory = await PricesRepository.getCoinHistory(coinId, 50);
      
      if (localHistory.length === 0) {
        throw new Error("No data available for this coin.");
      }

      const data = localHistory.map(h => ({
        timestamp: h.timestamp.getTime(),
        price: Number(h.price),
      })).reverse(); // DB is DESC, we need chronological for chart

      return data;
    }
  }
}
