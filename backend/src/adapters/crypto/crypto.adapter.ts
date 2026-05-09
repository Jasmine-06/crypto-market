export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  image: string;
  marketCap: number;
  priceChangePercentage24h: number;
  lastUpdated: string;
}

export interface CryptoAdapter {
  getPrices(coinIds: string[]): Promise<CryptoPrice[]>;
  getCoinHistory(coinId: string, days: number): Promise<any>;
}
