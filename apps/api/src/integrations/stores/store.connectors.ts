import { ProductCandidate } from "../../common/types.js";

export async function fetchStoreCandidates(hint: string): Promise<ProductCandidate[]> {
  const seed = Math.max(1, hint.length % 7);

  return [
    {
      store: "amazon",
      title: `Amazon candidate for ${hint}`,
      price: 100 + seed,
      currency: "USD",
      sourceUrl: "https://www.amazon.com/dp/example",
      score: 0.9
    },
    {
      store: "noon",
      title: `Noon candidate for ${hint}`,
      price: 95 + seed,
      currency: "USD",
      sourceUrl: "https://www.noon.com/example",
      score: 0.84
    },
    {
      store: "aliexpress",
      title: `AliExpress candidate for ${hint}`,
      price: 88 + seed,
      currency: "USD",
      sourceUrl: "https://www.aliexpress.com/item/example",
      score: 0.8
    }
  ];
}
