import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatCurrency, exportToCSV, exportToJSON } from "../utils/helpers";
import { CATEGORIES, CATEGORY_COLORS } from "../data/mockData";
import { Search, ArrowUpDown, Download, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { format } from "date-fns";

const EMPTY_FORM = { description: "", amount: "", category: CATEGORIES[0], type: "expense", date: format(new Date(), "yyyy-MM-dd") };

function TransactionModal({ tx, onSave, onClose }) {
  const [form, setForm] = useState(tx || EMPTY_FORM);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const handleSave = () => {
    if (!form.description || !form.amount || !form.date) return;
    onSave({ ...form, amount: parseFloat(form.amount), id: tx?.id || Date.now() });
    onClose();
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3>{tx ? "Edit Transaction" : "Add Transaction"}</h3>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal__body">
          <label className="form-label">Description
            <input className="form-input" value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="e.g. Grocery shopping" />
          </label>
          <label className="form-label">Amount (₹)
            <input className="form-input" type="number" value={form.amount} onChange={(e) => set("amount", e.target.value)} placeholder="0" />
          </label>
          <label className="form-label">Date
            <input className="form-input" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
          </label>
          <label className="form-label">Type
            <select className="form-input" value={form.type} onChange={(e) => set("type", e.target.value)}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="form-label">Category
            <select className="form-input" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <div className="modal__footer">
          <button className="btn btn--ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSave}><Check size={16} /> Save</button>
        </div>
      </div>
    </div>
  );
}

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, filters, sortConfig, role } = state;
  const [modal, setModal] = useState(null); // null | 'add' | txObject
  const isAdmin = role === "admin";

  const filtered = transactions
    .filter((t) => {
      if (filters.search && !t.description.toLowerCase().includes(filters.search.toLowerCase()) && !t.category.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.category !== "all" && t.category !== filters.category) return false;
      if (filters.type !== "all" && t.type !== filters.type) return false;
      if (filters.dateFrom && t.date < filters.dateFrom) return false;
      if (filters.dateTo && t.date > filters.dateTo) return false;
      return true;
    })
    .sort((a, b) => {
      const { key, dir } = sortConfig;
      const av = key === "amount" ? a.amount : a[key];
      const bv = key === "amount" ? b.amount : b[key];
      return dir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });

  const toggleSort = (key) => {
    dispatch({ type: "SET_SORT", payload: { key, dir: sortConfig.key === key && sortConfig.dir === "asc" ? "desc" : "asc" } });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) dispatch({ type: "DELETE_TRANSACTION", payload: id });
  };

  return (
    <div className="transactions-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Transactions</h2>
          <p className="section-sub">{filtered.length} of {transactions.length} shown</p>
        </div>
        <div className="section-actions">
          <button className="btn btn--ghost btn--sm" onClick={() => exportToCSV(filtered)}>
            <Download size={14} /> CSV
          </button>
          <button className="btn btn--ghost btn--sm" onClick={() => exportToJSON(filtered)}>
            <Download size={14} /> JSON
          </button>
          {isAdmin && (
            <button className="btn btn--primary btn--sm" onClick={() => setModal("add")}>
              <Plus size={14} /> Add
            </button>
          )}
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-wrap">
          <Search size={15} className="search-icon" />
          <input
            className="form-input search-input"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })}
          />
        </div>
        <select className="form-input filter-select" value={filters.type} onChange={(e) => dispatch({ type: "SET_FILTER", payload: { type: e.target.value } })}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="form-input filter-select" value={filters.category} onChange={(e) => dispatch({ type: "SET_FILTER", payload: { category: e.target.value } })}>
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="date" className="form-input filter-select" value={filters.dateFrom} onChange={(e) => dispatch({ type: "SET_FILTER", payload: { dateFrom: e.target.value } })} />
        <input type="date" className="form-input filter-select" value={filters.dateTo} onChange={(e) => dispatch({ type: "SET_FILTER", payload: { dateTo: e.target.value } })} />
        <button className="btn btn--ghost btn--sm" onClick={() => dispatch({ type: "RESET_FILTERS" })}>Reset</button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">📭</div>
          <p>No transactions found</p>
          <small>Try adjusting your filters</small>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort("date")} className="sortable">Date <ArrowUpDown size={12} /></th>
                <th>Description</th>
                <th onClick={() => toggleSort("category")} className="sortable">Category <ArrowUpDown size={12} /></th>
                <th>Type</th>
                <th onClick={() => toggleSort("amount")} className="sortable text-right">Amount <ArrowUpDown size={12} /></th>
                {isAdmin && <th className="text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="tx-row">
                  <td className="tx-date">{format(new Date(t.date), "dd MMM yyyy")}</td>
                  <td className="tx-desc">{t.description}</td>
                  <td>
                    <span className="category-badge" style={{ background: (CATEGORY_COLORS[t.category] || "#6b7280") + "20", color: CATEGORY_COLORS[t.category] || "#6b7280" }}>
                      {t.category}
                    </span>
                  </td>
                  <td>
                    <span className={`type-badge type-badge--${t.type}`}>{t.type}</span>
                  </td>
                  <td className={`tx-amount tx-amount--${t.type}`}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </td>
                  {isAdmin && (
                    <td className="tx-actions">
                      <button className="icon-btn" onClick={() => setModal(t)}><Pencil size={14} /></button>
                      <button className="icon-btn icon-btn--danger" onClick={() => handleDelete(t.id)}><Trash2 size={14} /></button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <TransactionModal
          tx={modal === "add" ? null : modal}
          onSave={(data) => dispatch({ type: modal === "add" ? "ADD_TRANSACTION" : "UPDATE_TRANSACTION", payload: data })}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
