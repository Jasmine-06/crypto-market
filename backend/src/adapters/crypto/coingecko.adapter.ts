import type { CryptoAdapter, CryptoPrice } from "./crypto.adapter";
import logger from "@/utils/logger";

enum CircuitState {
  CLOSED,
  OPEN,
  HALF_OPEN
}

export class CoinGeckoAdapter implements CryptoAdapter {
  private readonly baseUrl = "https://api.coingecko.com/api/v3";
  
  // Circuit Breaker State
  private circuitState: CircuitState = CircuitState.CLOSED;
  private failureCount = 0;
  private lastFailureTime = 0;
  private readonly FAILURE_THRESHOLD = 3;
  private readonly RESET_TIMEOUT = 120000; // 120 seconds (2 minutes)

  private async fetchWithRetry(url: string, retries = 3, backoff = 2000): Promise<any> {
    // Check Circuit Breaker
    if (this.circuitState === CircuitState.OPEN) {
      if (Date.now() - this.lastFailureTime > this.RESET_TIMEOUT) {
        logger.warn("🟠 Circuit HALF-OPEN: Testing API...");
        this.circuitState = CircuitState.HALF_OPEN;
      } else {
        throw new Error("🔴 Circuit is OPEN: Skipping API call to prevent overloading");
      }
    }

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 429) {
          logger.warn("⚠️ Rate limited (429)");
          this.handleFailure();
          if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, backoff));
            return this.fetchWithRetry(url, retries - 1, backoff * 2);
          }
        }
        throw new Error(`CoinGecko API error: ${response.statusText}`);
      }

      this.handleSuccess();
      return await response.json();
    } catch (error) {
      this.handleFailure();
      if (retries > 0) {
        logger.warn(`⚠️ Fetch failed. Retrying in ${backoff}ms... (${retries} left)`);
        await new Promise(resolve => setTimeout(resolve, backoff));
        return this.fetchWithRetry(url, retries - 1, backoff * 2);
      }
      throw error;
    }
  }

  private handleSuccess() {
    this.failureCount = 0;
    this.circuitState = CircuitState.CLOSED;
  }

  private handleFailure() {
    this.failureCount++;
    this.lastFailureTime = Date.now();
    if (this.failureCount >= this.FAILURE_THRESHOLD) {
      logger.error("🔴 Circuit OPEN: Too many failures, pausing API calls");
      this.circuitState = CircuitState.OPEN;
    }
  }

  async getPrices(coinIds: string[]): Promise<CryptoPrice[]> {
    const ids = coinIds.join(",");
    const url = `${this.baseUrl}/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&sparkline=false&price_change_percentage=24h`;
    
    const data = await this.fetchWithRetry(url);
    
    return data.map((coin: any) => ({
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      currentPrice: coin.current_price,
      image: coin.image,
      marketCap: coin.market_cap,
      priceChangePercentage24h: coin.price_change_percentage_24h,
      lastUpdated: coin.last_updated,
    }));
  }

  async getCoinHistory(coinId: string, days: number = 7): Promise<any> {
    const url = `${this.baseUrl}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`;
    return await this.fetchWithRetry(url);
  }
}
