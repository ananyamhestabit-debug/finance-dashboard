import React from "react";
import { getCategoryBreakdown, getMonthlyComparison, CATEGORY_COLORS } from "../data/mockData";
import { formatCurrency } from "../utils/helpers";
import { TrendingUp, TrendingDown, Award, Target, AlertCircle } from "lucide-react";

export default function Insights({ transactions }) {
  const breakdown = getCategoryBreakdown(transactions);
  const monthly = getMonthlyComparison(transactions);
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const savingsRate = income > 0 ? ((income - expenses) / income * 100) : 0;
  const topCategory = breakdown[0];

  // Month-over-month
  const lastTwo = monthly.slice(-2);
  const momChange = lastTwo.length === 2
    ? ((lastTwo[1].expenses - lastTwo[0].expenses) / lastTwo[0].expenses * 100).toFixed(1)
    : 0;

  const insights = [
    {
      icon: Award,
      color: "orange",
      title: "Top Spending Category",
      value: topCategory ? topCategory.name : "N/A",
      sub: topCategory ? `${formatCurrency(topCategory.value)} spent` : "",
      dot: topCategory ? CATEGORY_COLORS[topCategory.name] : "#6b7280",
    },
    {
      icon: savingsRate >= 20 ? TrendingUp : TrendingDown,
      color: savingsRate >= 20 ? "green" : "red",
      title: "Savings Rate",
      value: `${savingsRate.toFixed(1)}%`,
      sub: savingsRate >= 20 ? "Great! Above 20% target" : "Below 20% recommended",
    },
    {
      icon: momChange > 0 ? TrendingUp : TrendingDown,
      color: momChange > 0 ? "red" : "green",
      title: "Month-over-Month Spending",
      value: `${momChange > 0 ? "+" : ""}${momChange}%`,
      sub: momChange > 0 ? "Spending increased vs last month" : "Spending decreased vs last month",
    },
    {
      icon: Target,
      color: "blue",
      title: "Income vs Expenses",
      value: formatCurrency(income - expenses),
      sub: income >= expenses ? "You're in surplus 🎉" : "You're in deficit ⚠️",
    },
  ];

  return (
    <div className="insights-section">
      <h2 className="section-title">Financial Insights</h2>
      <p className="section-sub">Key observations from your data</p>

      <div className="insights-grid">
        {insights.map((ins, i) => (
          <div key={i} className={`insight-card insight-card--${ins.color}`}>
            <div className={`insight-icon insight-icon--${ins.color}`}>
              <ins.icon size={22} />
            </div>
            <div className="insight-content">
              <div className="insight-title">{ins.title}</div>
              <div className="insight-value" style={ins.dot ? { color: ins.dot } : {}}>{ins.value}</div>
              <div className="insight-sub">{ins.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="breakdown-list-card">
        <h3 className="chart-card__title">Category Breakdown <span className="badge">Expense detail</span></h3>
        {breakdown.length === 0 ? (
          <div className="empty-state">
            <AlertCircle size={24} />
            <p>No expense data yet</p>
          </div>
        ) : (
          <div className="breakdown-list">
            {breakdown.map((item) => {
              const pct = expenses > 0 ? (item.value / expenses * 100).toFixed(1) : 0;
              return (
                <div key={item.name} className="breakdown-item">
                  <div className="breakdown-item__label">
                    <span className="breakdown-dot" style={{ background: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <div className="breakdown-item__bar-wrap">
                    <div className="breakdown-item__bar" style={{ width: `${pct}%`, background: item.color }} />
                  </div>
                  <div className="breakdown-item__values">
                    <span>{formatCurrency(item.value)}</span>
                    <span className="text-muted">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
