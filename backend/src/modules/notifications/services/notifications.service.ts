import { NotificationsRepository } from "../repositories/notifications.repository";
import { notifyUser } from "@/utils/socket";

export class NotificationsService {
  static async createNotification(userId: string, type: string, title: string, message: string, data?: any) {
    const notification = await NotificationsRepository.create({
      userId,
      type,
      title,
      message,
      data: data ? JSON.stringify(data) : null,
    });

    // Also notify via socket for real-time update
    notifyUser(userId, {
      type: "notification",
      notification,
    });

    return notification;
  }

  static async getNotifications(userId: string) {
    return await NotificationsRepository.findByUserId(userId);
  }

  static async markRead(notificationId: string) {
    return await NotificationsRepository.markAsRead(notificationId);
  }

  static async markAllRead(userId: string) {
    return await NotificationsRepository.markAllAsRead(userId);
  }
}
