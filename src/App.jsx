import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import { BalanceTrendChart, SpendingPieChart, MonthlyBarChart } from "./components/Charts";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import "./App.css";

function Dashboard({ transactions }) {
  return (
    <div className="dashboard-page">
      <SummaryCards transactions={transactions} />
      <div className="charts-grid">
        <BalanceTrendChart transactions={transactions} />
        <SpendingPieChart transactions={transactions} />
      </div>
      <MonthlyBarChart transactions={transactions} />
    </div>
  );
}

function AppContent() {
  const { state } = useApp();
  const { transactions, activeTab } = state;

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        {activeTab === "dashboard" && <Dashboard transactions={transactions} />}
        {activeTab === "transactions" && <Transactions />}
        {activeTab === "insights" && <Insights transactions={transactions} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
