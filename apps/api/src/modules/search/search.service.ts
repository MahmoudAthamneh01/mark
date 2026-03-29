import { FastifyInstance } from "fastify";
import { createQuerySignature } from "./search.utils.js";
import { SearchRequestInput, SearchResponse } from "../../common/types.js";
import { getVisualHint } from "../../integrations/ai/ai.provider.js";
import { fetchStoreCandidates } from "../../integrations/stores/store.connectors.js";
import { pickBestCandidates } from "../agent/agent.service.js";
import { toAffiliateLinks } from "../links/link-brain.service.js";

export async function runSearchFlow(
  app: FastifyInstance,
  input: SearchRequestInput
): Promise<SearchResponse> {
  const signature = createQuerySignature(input);
  const cacheKey = `search:${signature}`;
  const cached = await app.redis.get(cacheKey);

  if (cached) {
    await app.db.execute(
      `insert into search_requests(query_signature, source, cached_hit, products_count)
       values($1, $2, $3, $4)`,
      [signature, input.imageUrl ? "image_url" : "image_base64", true, 0]
    );

    return JSON.parse(cached) as SearchResponse;
  }

  const hint = await getVisualHint(input);
  const rawCandidates = await fetchStoreCandidates(hint);
  const ranked = pickBestCandidates(rawCandidates);
  const products = toAffiliateLinks(ranked);

  const response: SearchResponse = {
    querySignature: signature,
    products,
    cached: false
  };

  await app.redis.set(cacheKey, JSON.stringify(response), "EX", 900);
  await app.db.execute(
    `insert into search_requests(query_signature, source, cached_hit, products_count)
     values($1, $2, $3, $4)`,
    [signature, input.imageUrl ? "image_url" : "image_base64", false, products.length]
  );

  return response;
}
