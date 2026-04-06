# finance-dashboard
=======
# FinanceIQ — Smart Finance Dashboard

A clean, interactive finance dashboard built with React. Track income, expenses, visualize trends, and manage transactions with role-based access control.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ and npm installed

### Installation & Run

```bash
# 1. Navigate to project folder
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The app opens at **http://localhost:3000**

---

## 🏗️ Build for Production

```bash
npm run build
```

This creates a `build/` folder with optimized static files.

---

## 🌐 Deploy Online

### Option 1: Vercel (Recommended — easiest)
```bash
npm install -g vercel
vercel
# Follow prompts → your app is live in 30 seconds
```

### Option 2: Netlify
```bash
npm run build
# Then drag & drop the `build/` folder to https://app.netlify.com/drop
```

### Option 3: GitHub Pages
```bash
npm install --save-dev gh-pages
# Add "homepage": "https://<username>.github.io/<repo>" to package.json
# Add to scripts: "predeploy": "npm run build", "deploy": "gh-pages -d build"
npm run deploy
```

---

## ✨ Features

| Feature | Description |
|---|---|
| **Dashboard Overview** | Summary cards + balance trend chart + spending pie + monthly bar chart |
| **Transactions** | Full CRUD table with search, filter by category/type/date, sorting, export CSV/JSON |
| **Insights** | Top spending category, savings rate, MoM comparison, income vs expense delta |
| **Role-Based UI** | Admin can add/edit/delete; Viewer is read-only — switch via navbar dropdown |
| **Dark Mode** | Toggle between light/dark themes |
| **Data Persistence** | All data and preferences saved in localStorage |
| **Responsive** | Works on mobile, tablet, and desktop |

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation, role switcher, dark mode
│   ├── SummaryCards.jsx    # Balance, Income, Expenses, Savings Rate
│   ├── Charts.jsx          # Area, Pie, Bar charts via Recharts
│   ├── Transactions.jsx    # Table with filter/sort/CRUD modal
│   └── Insights.jsx        # Financial insights + category breakdown
├── context/
│   └── AppContext.jsx      # Global state via useReducer + Context
├── data/
│   └── mockData.js         # 30 sample transactions + data generators
└── utils/
    └── helpers.js          # formatCurrency, exportCSV, exportJSON
```

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Recharts** — Charts (Area, Pie, Bar)
- **Lucide React** — Icon library
- **date-fns** — Date formatting
- **Context API + useReducer** — State management
- **localStorage** — Data persistence
- **CSS Variables** — Theming (light/dark)

---

## 🔐 Role-Based Access

| Role | Permissions |
|---|---|
| **Viewer** | View dashboard, transactions, insights |
| **Admin** | All viewer permissions + Add/Edit/Delete transactions |

Switch roles using the dropdown in the navbar (top right).

---

## 📊 Mock Data

30 realistic transactions covering the past 25 days in Indian Rupees (₹), spanning categories: Salary, Freelance, Food & Dining, Transport, Rent, Shopping, Health, Utilities, Entertainment, Investment.

