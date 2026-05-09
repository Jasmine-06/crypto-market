import { z } from "zod";

export const createAlertSchema = z.object({
  body: z.object({
    coinId: z.string().min(1, "Coin ID is required"),
    targetPrice: z.number().positive("Target price must be positive"),
    condition: z.enum(["above", "below"], {
      message: "Condition must be 'above' or 'below'",
    }),
  }),
});
