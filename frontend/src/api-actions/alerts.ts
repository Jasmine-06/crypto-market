import { apiClient } from "@/lib/api-client";
import type { ApiResponse, Alert } from "@/types";

export const alertsActions = {
  create: async (data: any) => {
    return apiClient.post<any, ApiResponse<Alert>>("/alerts", data);
  },
  list: async () => {
    return apiClient.get<any, ApiResponse<Alert[]>>("/alerts");
  },
};
