import { createHash } from "node:crypto";
import { SearchRequestInput } from "../../common/types.js";

export function createQuerySignature(input: SearchRequestInput): string {
  const normalized = JSON.stringify({
    imageUrl: input.imageUrl ?? "",
    imageBase64: input.imageBase64?.slice(0, 128) ?? "",
    userId: input.userId ?? ""
  });

  return createHash("sha256").update(normalized).digest("hex").slice(0, 24);
}
