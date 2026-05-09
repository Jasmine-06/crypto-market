export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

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

export interface Alert {
  id: string;
  coinId: string;
  targetPrice: number;
  condition: "above" | "below";
  isActive: boolean;
  triggeredAt?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  timestamp: string;
}
