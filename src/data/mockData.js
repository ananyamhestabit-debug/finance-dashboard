import { subDays, format } from "date-fns";

const today = new Date();

export const CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Health",
  "Utilities",
  "Rent",
  "Salary",
  "Freelance",
  "Investment",
];

export const CATEGORY_COLORS = {
  "Food & Dining": "#f97316",
  Transport: "#3b82f6",
  Shopping: "#8b5cf6",
  Entertainment: "#ec4899",
  Health: "#10b981",
  Utilities: "#f59e0b",
  Rent: "#ef4444",
  Salary: "#22c55e",
  Freelance: "#06b6d4",
  Investment: "#a855f7",
};

export const INITIAL_TRANSACTIONS = [
  { id: 1, date: format(subDays(today, 0), "yyyy-MM-dd"), description: "Monthly Salary", amount: 85000, category: "Salary", type: "income" },
  { id: 2, date: format(subDays(today, 1), "yyyy-MM-dd"), description: "Rent Payment", amount: 22000, category: "Rent", type: "expense" },
  { id: 3, date: format(subDays(today, 1), "yyyy-MM-dd"), description: "Swiggy Order", amount: 450, category: "Food & Dining", type: "expense" },
  { id: 4, date: format(subDays(today, 2), "yyyy-MM-dd"), description: "Uber Ride", amount: 280, category: "Transport", type: "expense" },
  { id: 5, date: format(subDays(today, 2), "yyyy-MM-dd"), description: "Netflix Subscription", amount: 649, category: "Entertainment", type: "expense" },
  { id: 6, date: format(subDays(today, 3), "yyyy-MM-dd"), description: "Freelance Project", amount: 15000, category: "Freelance", type: "income" },
  { id: 7, date: format(subDays(today, 3), "yyyy-MM-dd"), description: "Grocery Shopping", amount: 2100, category: "Food & Dining", type: "expense" },
  { id: 8, date: format(subDays(today, 4), "yyyy-MM-dd"), description: "Electricity Bill", amount: 1800, category: "Utilities", type: "expense" },
  { id: 9, date: format(subDays(today, 4), "yyyy-MM-dd"), description: "Amazon Purchase", amount: 3200, category: "Shopping", type: "expense" },
  { id: 10, date: format(subDays(today, 5), "yyyy-MM-dd"), description: "Doctor Visit", amount: 800, category: "Health", type: "expense" },
  { id: 11, date: format(subDays(today, 6), "yyyy-MM-dd"), description: "Zomato Dinner", amount: 620, category: "Food & Dining", type: "expense" },
  { id: 12, date: format(subDays(today, 7), "yyyy-MM-dd"), description: "Ola Cab", amount: 190, category: "Transport", type: "expense" },
  { id: 13, date: format(subDays(today, 8), "yyyy-MM-dd"), description: "Investment - Mutual Fund", amount: 10000, category: "Investment", type: "expense" },
  { id: 14, date: format(subDays(today, 9), "yyyy-MM-dd"), description: "Salary Bonus", amount: 12000, category: "Salary", type: "income" },
  { id: 15, date: format(subDays(today, 10), "yyyy-MM-dd"), description: "Petrol", amount: 1500, category: "Transport", type: "expense" },
  { id: 16, date: format(subDays(today, 11), "yyyy-MM-dd"), description: "Gym Membership", amount: 1200, category: "Health", type: "expense" },
  { id: 17, date: format(subDays(today, 12), "yyyy-MM-dd"), description: "Spotify Premium", amount: 119, category: "Entertainment", type: "expense" },
  { id: 18, date: format(subDays(today, 13), "yyyy-MM-dd"), description: "Freelance Design", amount: 8000, category: "Freelance", type: "income" },
  { id: 19, date: format(subDays(today, 14), "yyyy-MM-dd"), description: "Water Bill", amount: 400, category: "Utilities", type: "expense" },
  { id: 20, date: format(subDays(today, 15), "yyyy-MM-dd"), description: "Restaurant Dinner", amount: 1800, category: "Food & Dining", type: "expense" },
  { id: 21, date: format(subDays(today, 16), "yyyy-MM-dd"), description: "Clothes Shopping", amount: 4500, category: "Shopping", type: "expense" },
  { id: 22, date: format(subDays(today, 17), "yyyy-MM-dd"), description: "Metro Card Recharge", amount: 500, category: "Transport", type: "expense" },
  { id: 23, date: format(subDays(today, 18), "yyyy-MM-dd"), description: "Medicine", amount: 320, category: "Health", type: "expense" },
  { id: 24, date: format(subDays(today, 19), "yyyy-MM-dd"), description: "Movie Tickets", amount: 800, category: "Entertainment", type: "expense" },
  { id: 25, date: format(subDays(today, 20), "yyyy-MM-dd"), description: "Internet Bill", amount: 999, category: "Utilities", type: "expense" },
  { id: 26, date: format(subDays(today, 21), "yyyy-MM-dd"), description: "Cafe Coffee", amount: 380, category: "Food & Dining", type: "expense" },
  { id: 27, date: format(subDays(today, 22), "yyyy-MM-dd"), description: "Investment Returns", amount: 4200, category: "Investment", type: "income" },
  { id: 28, date: format(subDays(today, 23), "yyyy-MM-dd"), description: "Gadget Purchase", amount: 5500, category: "Shopping", type: "expense" },
  { id: 29, date: format(subDays(today, 24), "yyyy-MM-dd"), description: "Auto Rickshaw", amount: 90, category: "Transport", type: "expense" },
  { id: 30, date: format(subDays(today, 25), "yyyy-MM-dd"), description: "Health Insurance", amount: 2500, category: "Health", type: "expense" },
];

export function generateBalanceTrend(transactions) {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let running = 50000;
  const trend = [];
  const byDate = {};
  sorted.forEach((t) => {
    if (!byDate[t.date]) byDate[t.date] = 0;
    byDate[t.date] += t.type === "income" ? t.amount : -t.amount;
  });
  const last30 = Array.from({ length: 30 }, (_, i) => format(subDays(today, 29 - i), "yyyy-MM-dd"));
  last30.forEach((date) => {
    running += byDate[date] || 0;
    trend.push({ date: format(new Date(date), "MMM d"), balance: running });
  });
  return trend;
}

export function getCategoryBreakdown(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const byCategory = {};
  expenses.forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });
  return Object.entries(byCategory)
    .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || "#6b7280" }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthlyComparison(transactions) {
  const months = {};
  transactions.forEach((t) => {
    const month = format(new Date(t.date), "MMM yyyy");
    if (!months[month]) months[month] = { month, income: 0, expenses: 0 };
    if (t.type === "income") months[month].income += t.amount;
    else months[month].expenses += t.amount;
  });
  return Object.values(months).slice(-6);
}
