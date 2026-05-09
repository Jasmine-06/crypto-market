import { apiClient } from "@/lib/api-client";
import type { ApiResponse, CryptoPrice } from "@/types";

export const pricesActions = {
  getLive: async () => {
    return apiClient.get<any, ApiResponse<CryptoPrice[]>>("/prices/live");
  },
  getHistory: async (coinId: string, range: string = "24H") => {
    return apiClient.get<any, ApiResponse<any>>(`/prices/history/${coinId}?range=${range}`);
  },
};
