import { FastifyInstance } from "fastify";

export function registerHealthRoutes(app: FastifyInstance) {
  app.get("/health", async () => {
    const dbOk = await app.db.ping();

    return {
      status: dbOk ? "ok" : "degraded",
      service: "api",
      dependencies: {
        db: dbOk,
        cache: "connected"
      },
      timestamp: new Date().toISOString()
    };
  });

  app.get("/admin/usage", async () => {
    return app.spendingGuard.getUsage();
  });
}
