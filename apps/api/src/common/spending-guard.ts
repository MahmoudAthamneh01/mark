export class SpendingGuard {
  private currentDailySpendUsd = 0;

  constructor(
    private readonly dailyLimitUsd: number,
    private readonly hardStop: boolean
  ) {}

  canSpend(estimatedCostUsd: number): { allowed: boolean; reason?: string } {
    if (this.currentDailySpendUsd + estimatedCostUsd <= this.dailyLimitUsd) {
      return { allowed: true };
    }

    if (this.hardStop) {
      return {
        allowed: false,
        reason: `Daily spending limit reached (${this.dailyLimitUsd} USD)`
      };
    }

    return { allowed: true, reason: "Soft limit exceeded, allowing with warning" };
  }

  trackSpend(amountUsd: number): void {
    this.currentDailySpendUsd += amountUsd;
  }

  getUsage() {
    return {
      currentDailySpendUsd: this.currentDailySpendUsd,
      dailyLimitUsd: this.dailyLimitUsd,
      usageRatio: this.currentDailySpendUsd / this.dailyLimitUsd
    };
  }
}
