import React, { useState, useMemo } from 'react';
import { MessageSquareText, Sparkles, ArrowRight, CheckCircle2, Wand2 } from 'lucide-react';
import { parseUpiText } from '../utils/upiParser.js';
import { formatINR, formatShortDate } from '../utils/formatters.js';
import { SAMPLE_SMS_PRESETS } from '../data/sampleTransactions.js';
import CategoryBadge from './CategoryBadge.jsx';

export default function SmsParserCard({ onAddParsed, onFillForm }) {
  const [rawText, setRawText] = useState('');
  const [feedback, setFeedback] = useState('');

  const parsed = useMemo(() => {
    if (!rawText.trim()) return null;
    return parseUpiText(rawText);
  }, [rawText]);

  const hasValidAmount = parsed && parsed.amount !== null && parsed.amount > 0;

  function handleQuickAdd() {
    if (!hasValidAmount) {
      setFeedback('Could not find an amount (e.g. Rs.185 or ₹45). Try a sample SMS below or edit in the form.');
      return;
    }
    onAddParsed({
      amount: parsed.amount,
      merchant: parsed.merchant,
      category: parsed.category,
      paymentMode: parsed.paymentMode,
      date: parsed.date,
      notes: parsed.notes,
    });
    setRawText('');
    setFeedback(`Added ${formatINR(parsed.amount)} for ${parsed.merchant} (${parsed.category})`);
    setTimeout(() => setFeedback(''), 3500);
  }

  function handleSendToForm() {
    if (!parsed) return;
    onFillForm(parsed);
    setFeedback('Loaded parsed details into the manual form.');
    setTimeout(() => setFeedback(''), 2500);
  }

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
            <MessageSquareText className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Quick Paste SMS / Receipt</h3>
            <p className="text-xs text-slate-500">
              Auto-extracts ₹ amount, merchant, UPI app &amp; category
            </p>
          </div>
        </div>
      </div>

      {/* 1-click sample SMS chips */}
      <div className="mt-3.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Try a sample Indian UPI SMS:
        </span>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {SAMPLE_SMS_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setRawText(preset.text);
                setFeedback('');
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800 transition cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <textarea
          rows={3}
          value={rawText}
          onChange={(e) => {
            setRawText(e.target.value);
            if (feedback) setFeedback('');
          }}
          placeholder="Paste bank/UPI SMS here, e.g.: Rs.185.00 debited to VPA swiggy@axisbank (Swiggy) via UPI/PhonePe..."
          aria-label="Paste UPI SMS or receipt text"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 resize-none"
        />
      </div>

      {/* Live Parsed Preview */}
      {parsed && (
        <div className="mt-3 rounded-xl border border-teal-200/80 bg-teal-50/40 p-3.5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
              <Sparkles className="w-3.5 h-3.5" />
              Parsed Preview
            </span>
            {parsed.matchedKeyword && (
              <span className="text-[11px] text-slate-500">
                Matched &ldquo;{parsed.matchedKeyword}&rdquo;
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block">Amount</span>
              <span className="font-bold text-slate-900 text-sm tabular-nums">
                {hasValidAmount ? formatINR(parsed.amount) : 'Not detected'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Merchant</span>
              <span className="font-semibold text-slate-900 truncate block">
                {parsed.merchant || 'Unknown'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Category</span>
              <div className="mt-0.5">
                <CategoryBadge category={parsed.category} size="xs" />
              </div>
            </div>
            <div>
              <span className="text-slate-500 block">Mode &amp; Date</span>
              <span className="font-medium text-slate-700 block mt-0.5">
                {parsed.paymentMode} • {formatShortDate(parsed.date)}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!hasValidAmount}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
            >
              Add Parsed Expense
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleSendToForm}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              Edit in Form
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-teal-700">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedback}
        </p>
      )}
    </div>
  );
}
