export interface PriceAlertRule {
  productId: string;
  thresholdPrice: number;
  channel: "x_dm" | "telegram";
}

export async function evaluateAlertRules(): Promise<void> {
  // Placeholder for price/availability checks and DM dispatch.
}
