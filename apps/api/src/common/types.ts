export type StoreName = "amazon" | "noon" | "aliexpress";

export interface SearchRequestInput {
  imageUrl?: string;
  imageBase64?: string;
  userId?: string;
}

export interface ProductCandidate {
  store: StoreName;
  title: string;
  price: number;
  currency: string;
  sourceUrl: string;
  score: number;
}

export interface SearchResponse {
  querySignature: string;
  products: ProductCandidate[];
  cached: boolean;
}
