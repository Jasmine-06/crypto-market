import { create } from "zustand";
import Cookies from "js-cookie";

interface AuthState {
  isLoggedIn: boolean;
  login: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: !!Cookies.get("access_token"),
  
  login: (accessToken, refreshToken) => {
    Cookies.set("access_token", accessToken);
    Cookies.set("refresh_token", refreshToken);
    set({ isLoggedIn: true });
  },
  
  logout: () => {
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");
    set({ isLoggedIn: false });
  },
  
  checkAuth: () => {
    set({ isLoggedIn: !!Cookies.get("access_token") });
  },
}));
