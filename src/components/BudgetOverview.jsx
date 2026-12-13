import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Pencil,
  Check,
  X,
  TrendingUp,
  Zap,
  Wallet,
  CalendarDays,
} from 'lucide-react';
import { formatINR, formatMonthLabel } from '../utils/formatters.js';

const BUDGET_PRESETS = [5000, 7500, 10000, 15000];

export default function BudgetOverview({
  monthlyBudget,
  onUpdateBudget,
  totalSpent,
  transactions,
  selectedMonth,
  topCategory,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState(String(monthlyBudget));
  const [error, setError] = useState('');

  useEffect(() => {
    setBudgetDraft(String(monthlyBudget));
  }, [monthlyBudget]);

  const remaining = monthlyBudget - totalSpent;
  const percentUsed = monthlyBudget > 0 ? (totalSpent / monthlyBudget) * 100 : 0;
  const clampedPercent = Math.min(100, Math.max(0, percentUsed));
  const isOverBudget = totalSpent > monthlyBudget;
  const isNearLimit = !isOverBudget && percentUsed >= 80;

  // Compute small UPI leaks (< ₹150) & daily average
  const smallUpiTx = transactions.filter((tx) => tx.amount < 150);
  const smallUpiTotal = smallUpiTx.reduce((sum, tx) => sum + tx.amount, 0);
  const uniqueDays = new Set(transactions.map((tx) => tx.date)).size;
  const avgDailySpend = uniqueDays > 0 ? totalSpent / uniqueDays : 0;

  function handleSaveBudget(e) {
    e.preventDefault();
    const parsed = Number(budgetDraft);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Enter a valid monthly budget above ₹0');
      return;
    }
    setError('');
    onUpdateBudget(Math.round(parsed));
    setIsEditing(false);
  }

  let progressColor = 'bg-teal-600';
  let statusBadge = {
    label: 'Healthy Pace',
    classes: 'bg-teal-50 text-teal-700 border-teal-200',
    Icon: CheckCircle2,
  };

  if (isOverBudget) {
    progressColor = 'bg-rose-600';
    statusBadge = {
      label: 'Over Budget',
      classes: 'bg-rose-50 text-rose-700 border-rose-200',
      Icon: AlertTriangle,
    };
  } else if (isNearLimit) {
    progressColor = 'bg-amber-500';
    statusBadge = {
      label: 'Approaching Limit',
      classes: 'bg-amber-50 text-amber-800 border-amber-200',
      Icon: AlertTriangle,
    };
  }

  const StatusIcon = statusBadge.Icon;

  return (
    <section aria-label="Monthly Budget Overview" className="space-y-4">
      {(isOverBudget || isNearLimit) && (
        <div
          role="alert"
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 shadow-xs ${
            isOverBudget
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                isOverBudget ? 'text-rose-600' : 'text-amber-600'
              }`}
            />
            <div className="text-sm">
              <p className="font-semibold">
                {isOverBudget
                  ? `Overspending Alert: You exceeded your ${formatMonthLabel(selectedMonth)} budget by ${formatINR(Math.abs(remaining))}`
                  : `Budget Alert: You have used ${percentUsed.toFixed(0)}% of your ${formatMonthLabel(selectedMonth)} budget`}
              </p>
              <p className="text-xs opacity-90 mt-0.5">
                {topCategory
                  ? `Highest spend is in ${topCategory.category} (${formatINR(topCategory.total)}). Review small recurring UPI spends below.`
                  : 'Review your category breakdown to cut non-essential spends.'}
              </p>
            </div>
          </div>
          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className={`self-start sm:self-center shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                isOverBudget
                  ? 'bg-white border-rose-300 text-rose-700 hover:bg-rose-100'
                  : 'bg-white border-amber-300 text-amber-800 hover:bg-amber-100'
              }`}
            >
              Adjust Budget
            </button>
          )}
        </div>
      )}

      <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {formatMonthLabel(selectedMonth)} Pulse
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadge.classes}`}
              >
                <StatusIcon className="w-3.5 h-3.5" />
                {statusBadge.label}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
                {formatINR(totalSpent)}
              </h2>
              <span className="text-sm text-slate-500 font-medium tabular-nums">
                spent of {formatINR(monthlyBudget)} budget
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            {isEditing ? (
              <form onSubmit={handleSaveBudget} className="w-full sm:w-auto">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="1"
                      step="100"
                      value={budgetDraft}
                      onChange={(e) => setBudgetDraft(e.target.value)}
                      aria-label="Monthly budget in rupees"
                      className="w-36 rounded-xl border border-slate-300 bg-slate-50 pl-7 pr-3 py-2 text-sm font-semibold text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 tabular-nums"
                      autoFocus
                    />
                  </div>
                  <button
                    type="submit"
                    aria-label="Save monthly budget"
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    type="button"
                    aria-label="Cancel budget edit"
                    onClick={() => {
                      setIsEditing(false);
                      setBudgetDraft(String(monthlyBudget));
                      setError('');
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {BUDGET_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBudgetDraft(String(preset))}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600 hover:border-teal-400 hover:text-teal-700 transition cursor-pointer"
                    >
                      {formatINR(preset)}
                    </button>
                  ))}
                </div>
                {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-teal-300 hover:bg-teal-50/60 hover:text-teal-800 transition cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit Monthly Budget ({formatINR(monthlyBudget)})
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-slate-600 tabular-nums">
              {percentUsed.toFixed(1)}% of monthly budget used
            </span>
            <span
              className={`tabular-nums ${
                isOverBudget ? 'text-rose-600' : 'text-teal-700'
              }`}
            >
              {isOverBudget
                ? `Over by ${formatINR(Math.abs(remaining))}`
                : `${formatINR(remaining)} remaining`}
            </span>
          </div>
          <div
            className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={Math.round(clampedPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
              style={{ width: `${clampedPercent}%` }}
            />
          </div>
        </div>

        {/* 4 Student Metric Cards */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Remaining</span>
              <Wallet className="w-4 h-4 text-teal-600" />
            </div>
            <p
              className={`mt-1.5 text-lg font-bold tabular-nums ${
                isOverBudget ? 'text-rose-600' : 'text-slate-900'
              }`}
            >
              {isOverBudget ? `-${formatINR(Math.abs(remaining))}` : formatINR(remaining)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {isOverBudget ? 'Exceeded limit' : 'Safe to spend'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Small UPI (&lt;₹150)</span>
              <Zap className="w-4 h-4 text-amber-500" />
            </div>
            <p className="mt-1.5 text-lg font-bold text-slate-900 tabular-nums">
              {formatINR(smallUpiTotal)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {smallUpiTx.length} micro-payments
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Active Day Avg</span>
              <CalendarDays className="w-4 h-4 text-indigo-500" />
            </div>
            <p className="mt-1.5 text-lg font-bold text-slate-900 tabular-nums">
              {formatINR(avgDailySpend)}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Across {uniqueDays || 0} active {uniqueDays === 1 ? 'day' : 'days'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Top Category</span>
              <TrendingUp className="w-4 h-4 text-orange-500" />
            </div>
            <p className="mt-1.5 text-sm sm:text-base font-bold text-slate-900 truncate">
              {topCategory ? topCategory.category : 'No data yet'}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
              {topCategory
                ? `${formatINR(topCategory.total)} (${topCategory.share.toFixed(0)}%)`
                : 'Add a transaction'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
