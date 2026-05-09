import Redis from "ioredis";
import logger from "./logger";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:63791";

export const redis = new Redis(REDIS_URL, {
  maxRetriesPerRequest: null,
});

export const pub = new Redis(REDIS_URL);
export const sub = new Redis(REDIS_URL);

redis.on("error", (err) => logger.error({ err }, "Redis Error"));
pub.on("error", (err) => logger.error({ err }, "Redis Pub Error"));
sub.on("error", (err) => logger.error({ err }, "Redis Sub Error"));

logger.info("📡 Redis connected");
