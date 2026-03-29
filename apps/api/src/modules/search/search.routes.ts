import { FastifyInstance } from "fastify";
import { z } from "zod";
import { runSearchFlow } from "./search.service.js";

const searchBodySchema = z.object({
  imageUrl: z.string().url().optional(),
  imageBase64: z.string().min(10).optional(),
  userId: z.string().optional()
});

export function registerSearchRoutes(app: FastifyInstance) {
  app.post("/api/search", async (request, reply) => {
    const parsed = searchBodySchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: parsed.error.flatten().fieldErrors });
    }

    const canSpend = app.spendingGuard.canSpend(0.0025);
    if (!canSpend.allowed) {
      return reply.status(429).send({ error: canSpend.reason });
    }

    const result = await runSearchFlow(app, parsed.data);
    app.spendingGuard.trackSpend(0.0025);
    return result;
  });
}
