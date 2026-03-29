import Fastify from "fastify";
import { env } from "./config/env.js";
import { registerHealthRoutes } from "./modules/admin/health.routes.js";
import { registerSearchRoutes } from "./modules/search/search.routes.js";
import { createRedisClient } from "./infrastructure/cache/redis.client.js";
import { createDbClient } from "./infrastructure/db/db.client.js";
import { SpendingGuard } from "./common/spending-guard.js";

export async function buildApp() {
  const app = Fastify({ logger: true });

  const redis = createRedisClient(env.REDIS_URL);
  const db = createDbClient(env.DATABASE_URL, env.DATABASE_SSL);
  const spendingGuard = new SpendingGuard(
    env.DAILY_SPENDING_LIMIT_USD,
    env.HARD_STOP_ON_LIMIT
  );

  app.decorate("redis", redis);
  app.decorate("db", db);
  app.decorate("spendingGuard", spendingGuard);

  app.addHook("onClose", async () => {
    await redis.quit();
    await db.close();
  });

  registerHealthRoutes(app);
  registerSearchRoutes(app);

  return app;
}

declare module "fastify" {
  interface FastifyInstance {
    redis: ReturnType<typeof createRedisClient>;
    db: ReturnType<typeof createDbClient>;
    spendingGuard: SpendingGuard;
  }
}
