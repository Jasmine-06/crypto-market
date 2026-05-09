import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/types";

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  data: string | null;
  isRead: boolean;
  createdAt: string;
}

export const notificationsActions = {
  list: async () => {
    return apiClient.get<any, ApiResponse<Notification[]>>("/notifications");
  },
  markAsRead: async (id: string) => {
    return apiClient.patch<any, ApiResponse<Notification>>(`/notifications/${id}/read`);
  },
  markAllAsRead: async () => {
    return apiClient.post<any, ApiResponse<any>>("/notifications/read-all");
  },
};
