import { useEffect, useState } from "react";

type Health = {
  status: string;
  service: string;
  timestamp: string;
};

type Usage = {
  currentDailySpendUsd: number;
  dailyLimitUsd: number;
  usageRatio: number;
};

const apiBase = "http://localhost:4000";

export function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [usage, setUsage] = useState<Usage | null>(null);

  useEffect(() => {
    void fetch(`${apiBase}/health`)
      .then((res) => res.json())
      .then(setHealth)
      .catch(() => setHealth(null));

    void fetch(`${apiBase}/admin/usage`)
      .then((res) => res.json())
      .then(setUsage)
      .catch(() => setUsage(null));
  }, []);

  return (
    <div className="page">
      <header className="hero">
        <p className="kicker">Core MVP Control Panel</p>
        <h1>AI Commerce Agent Dashboard</h1>
        <p className="subtitle">Phase 1 skeleton with usage guardrails and integration-ready architecture.</p>
      </header>

      <section className="grid">
        <article className="card">
          <h2>System Health</h2>
          <p>Status: {health?.status ?? "unavailable"}</p>
          <p>Service: {health?.service ?? "n/a"}</p>
          <p>Time: {health?.timestamp ?? "n/a"}</p>
        </article>

        <article className="card">
          <h2>Daily Spending</h2>
          <p>Current: {usage?.currentDailySpendUsd ?? 0} USD</p>
          <p>Limit: {usage?.dailyLimitUsd ?? 0} USD</p>
          <p>Usage ratio: {usage ? `${(usage.usageRatio * 100).toFixed(2)}%` : "n/a"}</p>
        </article>
      </section>
    </div>
  );
}
