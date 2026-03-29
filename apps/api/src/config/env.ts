import dotenv from "dotenv";
import { resolve } from "node:path";
import { z } from "zod";

dotenv.config({ path: resolve(process.cwd(), "../../.env") });
dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1),
  DATABASE_SSL: z
    .string()
    .default("false")
    .transform((value) => value.toLowerCase() === "true"),
  REDIS_URL: z.string().min(1),
  AI_PROVIDER_PRIMARY: z.string().default("qwen"),
  AI_PROVIDER_FALLBACK: z.string().default("kimi"),
  QWEN_VISION_ENDPOINT: z.string().url().optional(),
  KIMI_VISION_ENDPOINT: z.string().url().optional(),
  QWEN_API_KEY: z.string().optional(),
  KIMI_API_KEY: z.string().optional(),
  DAILY_SPENDING_LIMIT_USD: z.coerce.number().positive().default(10),
  HARD_STOP_ON_LIMIT: z
    .string()
    .default("true")
    .transform((value) => value.toLowerCase() === "true")
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error("Invalid environment variables", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
