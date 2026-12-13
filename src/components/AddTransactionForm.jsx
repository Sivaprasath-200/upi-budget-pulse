import React, { useState, useEffect } from 'react';
import { PlusCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, PAYMENT_MODES } from '../constants/categories.js';
import { detectCategory } from '../utils/upiParser.js';
import { toISODate } from '../utils/formatters.js';

const QUICK_AMOUNTS = [25, 50, 120, 250, 500];

export default function AddTransactionForm({ onAddTransaction, prefillDraft }) {
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [category, setCategory] = useState('Food & Mess');
  const [autoDetect, setAutoDetect] = useState(true);
  const [detectedHint, setDetectedHint] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI - GPay');
  const [date, setDate] = useState(toISODate(new Date()));
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Populate from SMS parser "Edit in Form"
  useEffect(() => {
    if (!prefillDraft) return;
    if (prefillDraft.amount) setAmount(String(prefillDraft.amount));
    if (prefillDraft.merchant) setMerchant(prefillDraft.merchant);
    if (prefillDraft.category) {
      setCategory(prefillDraft.category);
      setAutoDetect(false);
    }
    if (prefillDraft.paymentMode) setPaymentMode(prefillDraft.paymentMode);
    if (prefillDraft.date) setDate(prefillDraft.date);
    if (prefillDraft.notes) setNotes(prefillDraft.notes);
    setError('');
  }, [prefillDraft]);

  // Live auto-detection when merchant or notes change
  useEffect(() => {
    if (!autoDetect) return;
    const combined = `${merchant} ${notes}`.trim();
    if (!combined) {
      setDetectedHint('');
      return;
    }
    const result = detectCategory(combined);
    setCategory(result.category);
    setDetectedHint(
      result.matchedKeyword
        ? `Auto-detected "${result.category}" from "${result.matchedKeyword}"`
        : ''
    );
  }, [merchant, notes, autoDetect]);

  function handleSubmit(e) {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Please enter an amount greater than ₹0.');
      return;
    }
    if (!merchant.trim()) {
      setError('Please enter a merchant, friend, or expense title.');
      return;
    }

    onAddTransaction({
      amount: Math.round(numericAmount * 100) / 100,
      merchant: merchant.trim(),
      category,
      paymentMode,
      date: date || toISODate(new Date()),
      notes: notes.trim(),
    });

    setAmount('');
    setMerchant('');
    setNotes('');
    setError('');
    setAutoDetect(true);
    setDetectedHint('');
    setSuccessMsg(`Saved ${merchant.trim()}!`);
    setTimeout(() => setSuccessMsg(''), 2500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5 space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <PlusCircle className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Add UPI / Expense</h3>
            <p className="text-xs text-slate-500">
              Type &ldquo;swiggy&rdquo;, &ldquo;metro&rdquo;, &ldquo;xerox&rdquo; to auto-categorize
            </p>
          </div>
        </div>
      </div>

      {/* Amount & Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="tx-amount" className="block text-xs font-semibold text-slate-700 mb-1">
            Amount (₹) *
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
              ₹
            </span>
            <input
              id="tx-amount"
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (error) setError('');
              }}
              placeholder="150"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-8 pr-3 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 tabular-nums"
            />
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {QUICK_AMOUNTS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAmount(String(val))}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:border-teal-400 hover:text-teal-700 transition cursor-pointer"
              >
                ₹{val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="tx-date" className="block text-xs font-semibold text-slate-700 mb-1">
            Date
          </label>
          <input
            id="tx-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>
      </div>

      {/* Merchant / Title */}
      <div>
        <label htmlFor="tx-merchant" className="block text-xs font-semibold text-slate-700 mb-1">
          Merchant / Title *
        </label>
        <input
          id="tx-merchant"
          type="text"
          value={merchant}
          onChange={(e) => {
            setMerchant(e.target.value);
            if (error) setError('');
          }}
          placeholder="e.g., Swiggy, Metro Card, Campus Xerox, Jio Recharge"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        />
      </div>

      {/* Category & Payment Mode */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="tx-category" className="text-xs font-semibold text-slate-700">
              Category
            </label>
            <button
              type="button"
              onClick={() => setAutoDetect((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                autoDetect
                  ? 'bg-teal-50 text-teal-700 border border-teal-200'
                  : 'bg-slate-100 text-slate-500 border border-slate-200'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              {autoDetect ? 'Auto ON' : 'Manual'}
            </button>
          </div>
          <select
            id="tx-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setAutoDetect(false);
              setDetectedHint('');
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="tx-mode" className="block text-xs font-semibold text-slate-700 mb-1">
            Payment Mode
          </label>
          <select
            id="tx-mode"
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          >
            {PAYMENT_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>
      </div>

      {detectedHint && (
        <p className="text-[11px] font-medium text-teal-700 flex items-center gap-1 -mt-1">
          <Sparkles className="w-3 h-3" />
          {detectedHint}
        </p>
      )}

      {/* Notes */}
      <div>
        <label htmlFor="tx-notes" className="block text-xs font-semibold text-slate-700 mb-1">
          Notes (optional)
        </label>
        <input
          id="tx-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g., Lab manual printouts or shared hostel dinner"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-600">
          {error}
        </p>
      )}

      {successMsg && (
        <p className="text-xs font-medium text-teal-700 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          {successMsg}
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.99] transition cursor-pointer"
      >
        <PlusCircle className="w-4 h-4" />
        Add Transaction
      </button>
    </form>
  );
}
