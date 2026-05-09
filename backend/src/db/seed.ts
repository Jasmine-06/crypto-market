import { db } from "./connect-db";
import { users } from "./schema";
import { eq } from "drizzle-orm";
import logger from "@/utils/logger";

export async function seedDemoUser() {
  try {
    const demoEmail = "demo@kuvaka.io";
    const demoPassword = "demo123";

    // Check if user already exists
    const existing = await db.select().from(users).where(eq(users.email, demoEmail)).limit(1);

    if (existing.length === 0) {
      logger.info("🌱 Seeding demo user...");
      const hashedPassword = await Bun.password.hash(demoPassword);
      
      await db.insert(users).values({
        name: "Demo User",
        email: demoEmail,
        password: hashedPassword,
      });
      
      logger.info("✅ Demo user created successfully!");
    } else {
      logger.info("ℹ️ Demo user already exists, skipping seed.");
    }
  } catch (error) {
    logger.error({ error }, "❌ Failed to seed demo user");
  }
}
