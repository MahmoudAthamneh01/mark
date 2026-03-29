import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
const apiBase = "http://localhost:4000";
export function App() {
    const [health, setHealth] = useState(null);
    const [usage, setUsage] = useState(null);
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
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "hero", children: [_jsx("p", { className: "kicker", children: "Core MVP Control Panel" }), _jsx("h1", { children: "AI Commerce Agent Dashboard" }), _jsx("p", { className: "subtitle", children: "Phase 1 skeleton with usage guardrails and integration-ready architecture." })] }), _jsxs("section", { className: "grid", children: [_jsxs("article", { className: "card", children: [_jsx("h2", { children: "System Health" }), _jsxs("p", { children: ["Status: ", health?.status ?? "unavailable"] }), _jsxs("p", { children: ["Service: ", health?.service ?? "n/a"] }), _jsxs("p", { children: ["Time: ", health?.timestamp ?? "n/a"] })] }), _jsxs("article", { className: "card", children: [_jsx("h2", { children: "Daily Spending" }), _jsxs("p", { children: ["Current: ", usage?.currentDailySpendUsd ?? 0, " USD"] }), _jsxs("p", { children: ["Limit: ", usage?.dailyLimitUsd ?? 0, " USD"] }), _jsxs("p", { children: ["Usage ratio: ", usage ? `${(usage.usageRatio * 100).toFixed(2)}%` : "n/a"] })] })] })] }));
}
//# sourceMappingURL=App.js.map