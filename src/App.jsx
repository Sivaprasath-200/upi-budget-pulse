import React, { useState, useEffect, useMemo } from 'react';
import {
  IndianRupee,
  Sparkles,
  Download,
  FileJson,
  Trash2,
  GraduationCap,
  Undo2,
  ShieldCheck,
} from 'lucide-react';
import { CATEGORIES, DEFAULT_MONTHLY_BUDGET } from './constants/categories.js';
import { formatINR, formatMonthLabel, getMonthKey } from './utils/formatters.js';
import {
  loadTransactions,
  saveTransactions,
  loadMonthlyBudget,
  saveMonthlyBudget,
  clearAllStoredData,
  exportTransactionsToCSV,
  exportStateToJSON,
} from './utils/storage.js';
import {
  createSampleStudentTransactions,
  SAMPLE_STUDENT_BUDGET,
} from './data/sampleTransactions.js';
import BudgetOverview from './components/BudgetOverview.jsx';
import SmsParserCard from './components/SmsParserCard.jsx';
import AddTransactionForm from './components/AddTransactionForm.jsx';
import CategoryBreakdown from './components/CategoryBreakdown.jsx';
import TransactionList from './components/TransactionList.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';

export default function App() {
  const currentMonth = getMonthKey(new Date());

  const [transactions, setTransactions] = useState(() => loadTransactions());
  const [monthlyBudget, setMonthlyBudget] = useState(() => loadMonthlyBudget());
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [prefillDraft, setPrefillDraft] = useState(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');

  // Modals & notifications
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastDeleted, setLastDeleted] = useState(null);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    saveMonthlyBudget(monthlyBudget);
  }, [monthlyBudget]);

  function showToast(message, undoItem = null) {
    setToast(message);
    setLastDeleted(undoItem);
  }

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => {
      setToast(null);
      setLastDeleted(null);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Available months sorted descending
  const availableMonths = useMemo(() => {
    const monthSet = new Set([currentMonth]);
    for (const tx of transactions) {
      if (tx.date) monthSet.add(getMonthKey(tx.date));
    }
    return Array.from(monthSet).sort((a, b) => b.localeCompare(a));
  }, [transactions, currentMonth]);

  // Transactions scoped to the selected month (or all)
  const monthTransactions = useMemo(() => {
    if (selectedMonth === 'all') return transactions;
    return transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth);
  }, [transactions, selectedMonth]);

  const totalSpent = useMemo(
    () => monthTransactions.reduce((sum, tx) => sum + tx.amount, 0),
    [monthTransactions]
  );

  // Category statistics
  const categoryStats = useMemo(() => {
    const counts = {};
    const totals = {};
    for (const cat of CATEGORIES) {
      counts[cat.id] = 0;
      totals[cat.id] = 0;
    }

    for (const tx of monthTransactions) {
      const cat = totals[tx.category] !== undefined ? tx.category : 'Miscellaneous';
      totals[cat] += tx.amount;
      counts[cat] += 1;
    }

    return CATEGORIES.map((cat) => {
      const total = totals[cat.id] || 0;
      const share = totalSpent > 0 ? (total / totalSpent) * 100 : 0;
      return {
        category: cat.id,
        total,
        count: counts[cat.id] || 0,
        share,
      };
    }).sort((a, b) => b.total - a.total);
  }, [monthTransactions, totalSpent]);

  const topCategory = useMemo(() => {
    const nonZero = categoryStats.filter((item) => item.total > 0);
    return nonZero.length > 0 ? nonZero[0] : null;
  }, [categoryStats]);

  // Filtered & sorted history
  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return monthTransactions
      .filter((tx) => {
        if (categoryFilter !== 'All' && tx.category !== categoryFilter) return false;
        if (modeFilter !== 'All' && tx.paymentMode !== modeFilter) return false;
        if (q) {
          const haystack = `${tx.merchant} ${tx.notes || ''} ${tx.paymentMode} ${tx.category}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') {
          return b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0);
        }
        if (sortBy === 'date-asc') {
          return a.date.localeCompare(b.date) || (a.createdAt || 0) - (b.createdAt || 0);
        }
        if (sortBy === 'amount-desc') return b.amount - a.amount;
        if (sortBy === 'amount-asc') return a.amount - b.amount;
        return 0;
      });
  }, [monthTransactions, categoryFilter, modeFilter, searchQuery, sortBy]);

  function handleAddTransaction(draft) {
    const newTx = {
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      merchant: draft.merchant,
      amount: Number(draft.amount),
      category: draft.category || 'Miscellaneous',
      paymentMode: draft.paymentMode || 'UPI - Other',
      date: draft.date,
      notes: draft.notes || '',
      createdAt: Date.now(),
    };
    setTransactions((prev) => [newTx, ...prev]);
    setSelectedMonth(getMonthKey(newTx.date));
    showToast(`Added ${formatINR(newTx.amount)} for ${newTx.merchant}`);
  }

  function handleDeleteTransaction(id) {
    const target = transactions.find((tx) => tx.id === id);
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    if (target) {
      showToast(`Deleted "${target.merchant}" (${formatINR(target.amount)})`, target);
    }
  }

  function handleUndoDelete() {
    if (!lastDeleted) return;
    setTransactions((prev) => [lastDeleted, ...prev]);
    setToast(null);
    setLastDeleted(null);
  }

  function handleLoadSampleData() {
    const sample = createSampleStudentTransactions();
    setTransactions(sample);
    setMonthlyBudget(SAMPLE_STUDENT_BUDGET);
    setSelectedMonth(currentMonth);
    setCategoryFilter('All');
    setModeFilter('All');
    setSearchQuery('');
    showToast(`Loaded ${sample.length} Indian student UPI transactions!`);
  }

  function handleClearAllConfirm() {
    setTransactions([]);
    setMonthlyBudget(DEFAULT_MONTHLY_BUDGET);
    clearAllStoredData();
    setCategoryFilter('All');
    setModeFilter('All');
    setSearchQuery('');
    setIsClearModalOpen(false);
    showToast('Cleared all transactions and reset monthly budget.');
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-xs">
                <IndianRupee className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                    UPI Budget Pulse
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Student Life &amp; Learning
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Track micro-UPI spends, parse bank SMS receipts &amp; stop category leaks
                </p>
              </div>
            </div>

            {/* Action Toolbar */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                aria-label="Select month"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-teal-600 focus:bg-white focus:outline-none"
              >
                {availableMonths.map((monthKey) => (
                  <option key={monthKey} value={monthKey}>
                    {formatMonthLabel(monthKey)}
                  </option>
                ))}
                <option value="all">All Months</option>
              </select>

              <button
                type="button"
                onClick={handleLoadSampleData}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 shadow-xs transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Load Sample Student Data
              </button>

              <button
                type="button"
                onClick={() => exportTransactionsToCSV(monthTransactions)}
                disabled={monthTransactions.length === 0}
                title="Export visible month as CSV"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                CSV
              </button>

              <button
                type="button"
                onClick={() =>
                  exportStateToJSON({ monthlyBudget, transactions })
                }
                disabled={transactions.length === 0}
                title="Export full backup as JSON"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <FileJson className="w-3.5 h-3.5" />
                JSON
              </button>

              <button
                type="button"
                onClick={() => setIsClearModalOpen(true)}
                disabled={transactions.length === 0 && monthlyBudget === DEFAULT_MONTHLY_BUDGET}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <BudgetOverview
          monthlyBudget={monthlyBudget}
          onUpdateBudget={setMonthlyBudget}
          totalSpent={totalSpent}
          transactions={monthTransactions}
          selectedMonth={selectedMonth}
          topCategory={topCategory}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: SMS Parser + Add Form */}
          <div className="lg:col-span-5 space-y-6">
            <SmsParserCard
              onAddParsed={handleAddTransaction}
              onFillForm={(draft) => setPrefillDraft({ ...draft, _ts: Date.now() })}
            />
            <AddTransactionForm
              onAddTransaction={handleAddTransaction}
              prefillDraft={prefillDraft}
            />
          </div>

          {/* Right Column: Category Breakdown + Transaction List */}
          <div className="lg:col-span-7 space-y-6">
            <CategoryBreakdown
              categoryStats={categoryStats}
              totalSpent={totalSpent}
              activeCategoryFilter={categoryFilter}
              onSelectCategory={setCategoryFilter}
            />
            <TransactionList
              transactions={filteredTransactions}
              totalTransactionsInMonth={monthTransactions.length}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              modeFilter={modeFilter}
              onModeFilterChange={setModeFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              onDeleteTransaction={handleDeleteTransaction}
              onLoadSample={handleLoadSampleData}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white mt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>
              <strong>UPI Budget Pulse</strong> — 100% private &amp; offline-ready. All data stays in your browser&apos;s localStorage.
            </span>
          </p>
          <p>Built for Indian Students &amp; Everyday UPI Users</p>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          <span>{toast}</span>
          {lastDeleted && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-500 transition cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
              Undo
            </button>
          )}
        </div>
      )}

      {/* Confirm Clear All Modal */}
      <ConfirmModal
        isOpen={isClearModalOpen}
        title="Clear all transactions & reset budget?"
        message="This will permanently delete all saved transactions from localStorage and reset your monthly budget to ₹8,000. Export CSV or JSON first if you want a backup."
        confirmLabel="Yes, Clear Everything"
        onConfirm={handleClearAllConfirm}
        onCancel={() => setIsClearModalOpen(false)}
      />
    </div>
  );
}
