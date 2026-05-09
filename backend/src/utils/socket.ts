import { Server as SocketServer } from "socket.io";
import type { Server as HttpServer } from "http";
import logger from "./logger";
import { pub, sub } from "./redis";
import { verifyAccessToken } from "./auth";

let io: SocketServer;

export const initSocket = (server: HttpServer) => {
  io = new SocketServer(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    logger.info({ socketId: socket.id }, "👤 Client connected to WebSocket");

    const token = socket.handshake.auth.token;
    if (token) {
      try {
        const decoded = verifyAccessToken(token) as any;
        socket.join(`user:${decoded.id}`);
        logger.info({ socketId: socket.id, userId: decoded.id }, "🔐 Authenticated and joined private room");
      } catch (error) {
        logger.warn({ socketId: socket.id }, "⚠️ Invalid token on socket connection");
      }
    }

    socket.on("disconnect", () => {
      logger.info({ socketId: socket.id }, "🔌 Client disconnected");
    });
  });

  sub.subscribe("price_updates", "alert_triggered");
  sub.on("message", (channel, message) => {
    const data = JSON.parse(message);
    if (channel === "price_updates") {
      io.emit("price_update", data);
    } else if (channel === "alert_triggered") {
      io.to(`user:${data.userId}`).emit("alert_triggered", data.alert);
    }
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized!");
  }
  return io;
};

export const broadcastPrices = (prices: any) => {
  pub.publish("price_updates", JSON.stringify(prices));
};

export const notifyUser = (userId: string, alert: any) => {
  pub.publish("alert_triggered", JSON.stringify({ userId, alert }));
};
