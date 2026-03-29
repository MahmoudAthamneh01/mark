import { ProductCandidate } from "../../common/types.js";

export function pickBestCandidates(candidates: ProductCandidate[]): ProductCandidate[] {
  return candidates.sort((a, b) => b.score - a.score).slice(0, 10);
}
