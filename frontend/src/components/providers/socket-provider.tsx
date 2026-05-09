"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000";

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const queryClient = useQueryClient();

  useEffect(() => {
    const token = Cookies.get("access_token");
    
    const socketInstance = io(SOCKET_URL, {
      auth: { token },
      reconnection: true,
      reconnectionAttempts: 10,
    });

    socketInstance.on("connect", () => {
      setIsConnected(true);
      console.log("🟢 WebSocket Connected");
    });

    socketInstance.on("disconnect", () => {
      setIsConnected(false);
      console.log("🔴 WebSocket Disconnected");
    });

    socketInstance.on("alert_triggered", (alert) => {
      toast.success(`🔔 Alert: ${alert.coinId.toUpperCase()} Hit!`, {
        description: `Price reached $${alert.targetPrice.toLocaleString()} (${alert.condition})`,
        duration: 10000,
      });
      // Invalidate queries to refresh the tables
      queryClient.invalidateQueries({ queryKey: ["alerts"] });
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []); // Reconnect on mount

  // Handle token changes (logout/login)
  useEffect(() => {
    const interval = setInterval(() => {
      const currentToken = Cookies.get("access_token");
      if (socket && socket.auth && (socket.auth as any).token !== currentToken) {
        console.log("🔄 Token changed, reconnecting socket...");
        (socket.auth as any).token = currentToken;
        socket.disconnect().connect();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [socket]);

  return (
    <SocketContext.Provider value={{ socket, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};
