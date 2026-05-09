import { db } from "@/db/connect-db";
import { notifications } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";

export class NotificationsRepository {
  static async create(data: typeof notifications.$inferInsert) {
    const [result] = await db.insert(notifications).values(data).returning();
    return result;
  }

  static async findByUserId(userId: string, limit = 20) {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt))
      .limit(limit);
  }

  static async markAsRead(notificationId: string) {
    const [result] = await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, notificationId))
      .returning();
    return result;
  }

  static async markAllAsRead(userId: string) {
    return await db
      .update(notifications)
      .set({ isRead: true })
      .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)))
      .returning();
  }
}
