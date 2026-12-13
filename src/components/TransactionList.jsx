import React from 'react';
import { Search, Trash2, Inbox, Sparkles, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PAYMENT_MODES } from '../constants/categories.js';
import { formatINR, formatShortDate } from '../utils/formatters.js';
import CategoryBadge from './CategoryBadge.jsx';

export default function TransactionList({
  transactions,
  totalTransactionsInMonth,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  modeFilter,
  onModeFilterChange,
  sortBy,
  onSortByChange,
  onDeleteTransaction,
  onLoadSample,
}) {
  const filteredTotal = transactions.reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <section
      aria-label="Transaction History"
      className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Transaction History</h3>
          <p className="text-xs text-slate-500 tabular-nums">
            Showing {transactions.length} of {totalTransactionsInMonth} transactions •{' '}
            <span className="font-semibold text-slate-700">{formatINR(filteredTotal)}</span>
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search merchant or note..."
            aria-label="Search transactions"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-2 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => onCategoryFilterChange(e.target.value)}
          aria-label="Filter by category"
          className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800 focus:border-teal-600 focus:bg-white focus:outline-none"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>

        <select
          value={modeFilter}
          onChange={(e) => onModeFilterChange(e.target.value)}
          aria-label="Filter by payment mode"
          className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800 focus:border-teal-600 focus:bg-white focus:outline-none"
        >
          <option value="All">All Payment Modes</option>
          {PAYMENT_MODES.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>

        <div className="relative flex items-center">
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            aria-label="Sort transactions"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-8 pr-3 py-2 text-xs font-medium text-slate-800 focus:border-teal-600 focus:bg-white focus:outline-none"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
          </select>
        </div>
      </div>

      {/* List / Empty state */}
      {transactions.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 py-10 px-4 text-center">
          <Inbox className="w-9 h-9 text-slate-300 mx-auto" />
          <p className="mt-2.5 text-sm font-semibold text-slate-700">
            {totalTransactionsInMonth === 0
              ? 'No transactions recorded yet'
              : 'No transactions match your filters'}
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
            {totalTransactionsInMonth === 0
              ? 'Paste a UPI SMS above, add an expense manually, or load realistic Indian student transactions in one click.'
              : 'Try clearing the search bar or selecting All Categories.'}
          </p>
          {totalTransactionsInMonth === 0 && (
            <button
              type="button"
              onClick={onLoadSample}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Load Sample Student Data
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {transactions.map((tx) => (
            <li
              key={tx.id}
              className="py-3.5 flex items-start sm:items-center justify-between gap-3 group"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {tx.merchant}
                  </p>
                  <CategoryBadge category={tx.category} size="xs" />
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-500">
                  <span>{formatShortDate(tx.date)}</span>
                  <span>•</span>
                  <span className="font-medium text-slate-600">{tx.paymentMode}</span>
                  {tx.notes && (
                    <>
                      <span>•</span>
                      <span className="truncate max-w-xs text-slate-500">{tx.notes}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-sm sm:text-base font-bold text-slate-900 tabular-nums">
                  {formatINR(tx.amount)}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteTransaction(tx.id)}
                  aria-label={`Delete ${tx.merchant}`}
                  title="Delete transaction"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
