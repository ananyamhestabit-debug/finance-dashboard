import React from "react";
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from "lucide-react";
import { formatCurrency } from "../utils/helpers";

function SummaryCard({ title, amount, icon: Icon, color, trend, subtitle }) {
  return (
    <div className={`summary-card summary-card--${color}`}>
      <div className="summary-card__header">
        <div className={`summary-card__icon summary-card__icon--${color}`}>
          <Icon size={20} />
        </div>
        <span className="summary-card__trend">{trend}</span>
      </div>
      <div className="summary-card__amount">{formatCurrency(amount)}</div>
      <div className="summary-card__title">{title}</div>
      {subtitle && <div className="summary-card__subtitle">{subtitle}</div>}
    </div>
  );
}

export default function SummaryCards({ transactions }) {
  const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;
  const savings = income > 0 ? ((income - expenses) / income * 100).toFixed(1) : 0;

  return (
    <div className="summary-grid">
      <SummaryCard
        title="Total Balance"
        amount={balance}
        icon={Wallet}
        color="blue"
        trend={balance >= 0 ? "↑ Healthy" : "↓ Deficit"}
        subtitle="Net position"
      />
      <SummaryCard
        title="Total Income"
        amount={income}
        icon={TrendingUp}
        color="green"
        trend={`${transactions.filter(t=>t.type==='income').length} transactions`}
        subtitle="All time"
      />
      <SummaryCard
        title="Total Expenses"
        amount={expenses}
        icon={TrendingDown}
        color="red"
        trend={`${transactions.filter(t=>t.type==='expense').length} transactions`}
        subtitle="All time"
      />
      <SummaryCard
        title="Savings Rate"
        amount={0}
        icon={PiggyBank}
        color="purple"
        trend={`${savings}% saved`}
        subtitle="Of income"
        isSavings
        savingsRate={savings}
      />
    </div>
  );
}
