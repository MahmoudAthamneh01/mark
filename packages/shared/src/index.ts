export type ChannelType = "x_dm" | "telegram";

export interface UsageSnapshot {
  currentDailySpendUsd: number;
  dailyLimitUsd: number;
  usageRatio: number;
}
