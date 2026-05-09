import { pgTable, text, timestamp, uuid, doublePrecision, boolean, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const prices = pgTable("prices", {
  id: text("id").primaryKey(), // coinId like 'bitcoin'
  symbol: text("symbol").notNull(),
  name: text("name").notNull(),
  currentPrice: doublePrecision("current_price").notNull(),
  image: text("image"),
  marketCap: doublePrecision("market_cap").notNull(),
  priceChangePercentage24h: doublePrecision("price_change_24h").notNull(),
  lastUpdated: timestamp("last_updated").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const priceHistory = pgTable("price_history", {
  id: uuid("id").defaultRandom().primaryKey(),
  coinId: text("coin_id").notNull(),
  price: doublePrecision("price").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const alerts = pgTable("alerts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  coinId: text("coin_id").notNull(),
  targetPrice: doublePrecision("target_price").notNull(),
  condition: text("condition", { enum: ["above", "below"] }).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  triggeredAt: timestamp("triggered_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const portfolioPositions = pgTable("portfolio_positions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  coinId: text("coin_id").notNull(),
  quantity: doublePrecision("quantity").notNull(),
  purchasePrice: doublePrecision("purchase_price").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const notifications = pgTable("notifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  type: text("type").notNull(), // 'alert_triggered', etc.
  title: text("title").notNull(),
  message: text("message").notNull(),
  data: text("data"), // JSON string for extra info
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
