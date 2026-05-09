import { db } from "@/db/connect-db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export class AuthRepository {
  static async findByEmail(email: string) {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  static async findById(id: string) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  static async create(data: typeof users.$inferInsert) {
    const [user] = await db.insert(users).values(data).returning({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    });
    return user ?? null;
  }
}
