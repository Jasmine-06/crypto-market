import { apiClient } from "@/lib/api-client";
import type { ApiResponse, User } from "@/types";

export const authActions = {
  login: async (data: any) => {
    return apiClient.post<any, ApiResponse<{ user: User, accessToken: string, refreshToken: string }>>("/auth/login", data);
  },
  register: async (data: any) => {
    return apiClient.post<any, ApiResponse<{ user: User, accessToken: string, refreshToken: string }>>("/auth/register", data);
  },
  getMe: async () => {
    return apiClient.get<any, ApiResponse<User>>("/auth/me");
  },
};
