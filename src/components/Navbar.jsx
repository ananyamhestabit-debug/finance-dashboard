import React from "react";
import { useApp } from "../context/AppContext";
import { LayoutDashboard, Receipt, Lightbulb, Moon, Sun, Shield, Eye } from "lucide-react";

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: Receipt },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

export default function Navbar() {
  const { state, dispatch } = useApp();
  const { activeTab, darkMode, role } = state;

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">₿</span>
        <div>
          <span className="navbar__title">FinanceIQ</span>
          <span className="navbar__tagline">Smart Money Dashboard</span>
        </div>
      </div>

      <nav className="navbar__nav">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-btn ${activeTab === id ? "nav-btn--active" : ""}`}
            onClick={() => dispatch({ type: "SET_TAB", payload: id })}
          >
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="navbar__controls">
        <div className="role-switcher">
          <span className={`role-icon role-icon--${role}`}>
            {role === "admin" ? <Shield size={14} /> : <Eye size={14} />}
          </span>
          <select
            className="role-select"
            value={role}
            onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button className="icon-btn theme-btn" onClick={() => dispatch({ type: "TOGGLE_DARK" })}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
