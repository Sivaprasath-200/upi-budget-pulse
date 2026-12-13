import { DEFAULT_MONTHLY_BUDGET } from '../constants/categories.js';

const STORAGE_KEYS = {
  TRANSACTIONS: 'upi_budget_pulse_transactions_v1',
  BUDGET: 'upi_budget_pulse_monthly_budget_v1',
};

export function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadMonthlyBudget() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BUDGET);
    if (!raw) return DEFAULT_MONTHLY_BUDGET;
    const num = Number(raw);
    return Number.isFinite(num) && num > 0 ? num : DEFAULT_MONTHLY_BUDGET;
  } catch {
    return DEFAULT_MONTHLY_BUDGET;
  }
}

export function saveMonthlyBudget(budget) {
  try {
    localStorage.setItem(STORAGE_KEYS.BUDGET, String(budget));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function clearAllStoredData() {
  try {
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.BUDGET);
  } catch {
    // Ignore storage errors safely
  }
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportTransactionsToCSV(transactions) {
  const headers = ['Date', 'Merchant', 'Category', 'Payment Mode', 'Amount (INR)', 'Notes'];
  const rows = transactions.map((tx) => [
    escapeCsvCell(tx.date),
    escapeCsvCell(tx.merchant),
    escapeCsvCell(tx.category),
    escapeCsvCell(tx.paymentMode),
    escapeCsvCell(tx.amount),
    escapeCsvCell(tx.notes || ''),
  ]);
  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  triggerDownload(csvContent, 'upi-budget-pulse-transactions.csv', 'text/csv;charset=utf-8;');
}

export function exportStateToJSON({ monthlyBudget, transactions }) {
  const payload = {
    app: 'UPI Budget Pulse',
    exportedAt: new Date().toISOString(),
    monthlyBudget,
    transactions,
  };
  triggerDownload(
    JSON.stringify(payload, null, 2),
    'upi-budget-pulse-backup.json',
    'application/json;charset=utf-8;'
  );
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
