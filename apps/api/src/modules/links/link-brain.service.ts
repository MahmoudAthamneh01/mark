import { ProductCandidate } from "../../common/types.js";

const affiliateTags: Record<string, string> = {
  amazon: "aff=demo-amz",
  noon: "aff=demo-noon",
  aliexpress: "aff=demo-ali"
};

export function toAffiliateLinks(candidates: ProductCandidate[]): ProductCandidate[] {
  return candidates.map((item) => {
    const tag = affiliateTags[item.store];
    const separator = item.sourceUrl.includes("?") ? "&" : "?";

    return {
      ...item,
      sourceUrl: `${item.sourceUrl}${separator}${tag}`
    };
  });
}
