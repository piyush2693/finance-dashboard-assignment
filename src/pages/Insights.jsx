import React from "react";
import BarChart from "../components/BarChart";
import { fmt, calcSummary, getMonthTxs } from "../utils/finance";
import { MONTH_KEYS } from "../data/transactions";
import BudgetVsActual from "../components/BudgetVsActual";
function InsightCard({ type, icon, title, value, desc }) {
  return (
    <div
      className="relative overflow-hidden rounded-xl p-5 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl"
      style={{ background: "#0d121f", borderColor: "var(--border)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: `linear-gradient(90deg, ${
            type === "success"
              ? "#22c07a"
              : type === "danger"
              ? "#f25c6e"
              : type === "warning"
              ? "#f0c040"
              : "#6c63ff"
          }, transparent)`,
        }}
      />
      <div
        className="text-[0.9rem] font-mono tracking-[0.1em] uppercase mb-3"
        style={{ color: "var(--text3)" }}
      >
        {title}
      </div>
      <div
        className="font-display text-[1.5rem] font-bold tracking-tight mb-1.5"
        style={{
          color:
            type === "success"
              ? "#22c07a"
              : type === "danger"
              ? "#f25c6e"
              : "var(--text)",
        }}
      >
        {value}
      </div>
      <div
        className="text-[0.8rem] font-mono"
        style={{ color: "var(--text2)" }}
      >
        {desc}
      </div>
      <span className="absolute top-5 right-5 text-2xl opacity-[0.18]">
        {icon}
      </span>
    </div>
  );
}

export default function Insights({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  const cats = {};
  expenses.forEach((t) => {
    cats[t.category] = (cats[t.category] || 0) + t.amount;
  });

  const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  const topCat = sorted[0] || ["—", 0];

  const { income, balance } = calcSummary(transactions);
  const savings = income > 0 ? Math.round((balance / income) * 100) : 0;

  const currMonth = MONTH_KEYS[5];
  const prevMonth = MONTH_KEYS[4];

  const currE = calcSummary(getMonthTxs(transactions, currMonth)).expense;
  const prevE = calcSummary(getMonthTxs(transactions, prevMonth)).expense;

  const expDiff =
    prevE > 0 ? Math.round(((currE - prevE) / prevE) * 100) : 0;

  const avgMonthlyExpense = Math.round(
    MONTH_KEYS.reduce(
      (a, m) =>
        a + calcSummary(getMonthTxs(transactions, m)).expense,
      0
    ) / MONTH_KEYS.length
  );

  const totalExp =
    expenses.reduce((a, t) => a + t.amount, 0) || 1;

  const catCounts = {};
  expenses.forEach((t) => {
    catCounts[t.category] = (catCounts[t.category] || 0) + 1;
  });

  return (
    <div className="relative min-h-screen bg-app-bg">
      <div className="fixed inset-0 bg-soft-grid bg-[size:40px_40px] pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-soft-glow pointer-events-none z-0"></div>

      <div className="relative z-10 p-7 page-enter">
        <div className="flex items-baseline gap-2.5 mb-6">
          <div
            className="font-display text-[1.4rem] font-bold"
            style={{ color: "var(--text)" }}
          >
            Insights
          </div>
          <div
            className="text-[1rem] font-mono"
            style={{ color: "var(--text3)" }}
          >
            smart analytics
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <InsightCard
            type="primary"
            icon="🏆"
            title="TOP SPENDING CATEGORY"
            value={topCat[0]}
            desc={`${fmt(topCat[1])} total spent`}
          />

          <InsightCard
            type={savings >= 20 ? "success" : "danger"}
            icon={savings >= 20 ? "📈" : "💸"}
            title="SAVINGS RATE"
            value={`${savings}%`}
            desc={
              savings >= 30
                ? "Excellent!"
                : savings >= 15
                ? "Good progress"
                : "Needs improvement"
            }
          />

          <InsightCard
            type={expDiff <= 0 ? "success" : "danger"}
            icon={expDiff <= 0 ? "✓" : "↑"}
            title="VS LAST MONTH"
            value={`${expDiff > 0 ? "+" : ""}${expDiff}%`}
            desc={`Expenses ${expDiff > 0 ? "up" : "down"} vs prev month`}
          />

          <InsightCard
            type="warning"
            icon="⌀"
            title="AVG MONTHLY SPEND"
            value={fmt(avgMonthlyExpense)}
            desc="across last 6 months"
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 items-stretch">
          <BarChart transactions={transactions} />
          <BudgetVsActual transactions={transactions} />
        </div>
        <div className="flex items-baseline gap-2.5 mb-4">
          <div
            className="font-display text-[1.4rem] font-bold"
            style={{ color: "var(--text)" }}
          >
            Category Breakdown
          </div>
          <div
            className="text-[1rem] font-mono"
            style={{ color: "var(--text3)" }}
          >
            expense analysis
          </div>
        </div>

        <div
          className="rounded-xl border overflow-hidden"
          style={{ background: "#0d121f", borderColor: "var(--border)" }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr
                style={{
                  background: "#0b0f1a",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <th className="px-5 py-3 text-left text-[0.9rem] font-mono uppercase tracking-[0.1em]" style={{ color: "var(--text3)" }}>
                  Category
                </th>
                <th className="px-5 py-3 text-center text-[0.9rem] font-mono uppercase tracking-[0.1em]" style={{ color: "var(--text3)" }}>
                  Transactions
                </th>
                <th className="px-5 py-3 text-right text-[0.9rem] font-mono uppercase tracking-[0.1em]" style={{ color: "var(--text3)" }}>
                  Total Spent
                </th>
                <th className="px-5 py-3 text-right text-[0.9rem] font-mono uppercase tracking-[0.1em]" style={{ color: "var(--text3)" }}>
                  Share
                </th>
              </tr>
            </thead>

            <tbody>
              {sorted.map(([cat, val]) => {
                const pct = Math.round((val / totalExp) * 100);

                return (
                  <tr
                    key={cat}
                    className="transition-all duration-200"
                    style={{ borderBottom: "1px solid var(--border)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#090d17")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <td className="px-5 py-3 text-left">
                      <span className={`inline-flex px-2 py-0.5 rounded text-[0.75rem] font-mono`}>
                        {cat}
                      </span>
                    </td>

                    <td className="px-5 py-3 text-center text-[0.95rem] font-mono" style={{ color: "var(--text2)" }}>
                      {catCounts[cat] || 0}
                    </td>

                    <td className="px-5 py-3 text-right text-[1rem] font-mono font-semibold" style={{ color: "#f25c6e" }}>
                      {fmt(val)}
                    </td>

                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <div
                          className="w-[130px] h-[6px] rounded-full overflow-hidden"
                          style={{ background: "var(--surface3)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${pct}%`,
                              background: "rgba(108,99,255,0.8)",
                            }}
                          />
                        </div>

                        <span className="text-[0.8rem] font-mono" style={{ color: "var(--text3)" }}>
                          {pct}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
