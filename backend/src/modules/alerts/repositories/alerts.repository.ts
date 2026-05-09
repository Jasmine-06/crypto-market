import { db } from "@/db/connect-db";
import { alerts } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export class AlertsRepository {
  static async create(data: typeof alerts.$inferInsert) {
    const [alert] = await db.insert(alerts).values(data).returning();
    return alert;
  }

  static async findByUserId(userId: string) {
    return await db.select().from(alerts).where(eq(alerts.userId, userId));
  }

  static async findActive() {
    return await db.select().from(alerts).where(eq(alerts.isActive, true));
  }

  static async updateStatus(id: string, isActive: boolean, triggeredAt?: Date) {
    await db.update(alerts)
      .set({ isActive, triggeredAt })
      .where(eq(alerts.id, id));
  }
}
