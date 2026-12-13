import React from 'react';
import { PieChart } from 'lucide-react';
import { CATEGORIES } from '../constants/categories.js';
import { formatINR } from '../utils/formatters.js';
import { CategoryIcon } from './CategoryBadge.jsx';

export default function CategoryBreakdown({
  categoryStats,
  totalSpent,
  activeCategoryFilter,
  onSelectCategory,
}) {
  // Build SVG donut segments
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  const nonZeroStats = categoryStats.filter((item) => item.total > 0);

  return (
    <section
      aria-label="Category Breakdown"
      className="rounded-2xl bg-white border border-slate-200/90 shadow-xs p-5"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-100">
            <PieChart className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Category Breakdown</h3>
            <p className="text-xs text-slate-500">Click any category to filter transactions</p>
          </div>
        </div>
        {activeCategoryFilter !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800 underline underline-offset-2 cursor-pointer"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Donut Chart + Summary */}
      <div className="mt-4 flex flex-col sm:flex-row items-center gap-5">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="55"
              cy="55"
              r={radius}
              fill="transparent"
              stroke="#F1F5F9"
              strokeWidth="14"
            />
            {totalSpent > 0 &&
              nonZeroStats.map((item) => {
                const segmentLength = (item.total / totalSpent) * circumference;
                const strokeDasharray = `${segmentLength} ${circumference - segmentLength}`;
                const strokeDashoffset = -cumulativeOffset;
                cumulativeOffset += segmentLength;
                const meta = CATEGORIES.find((c) => c.id === item.category);

                return (
                  <circle
                    key={item.category}
                    cx="55"
                    cy="55"
                    r={radius}
                    fill="transparent"
                    stroke={meta?.color || '#64748B'}
                    strokeWidth="14"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-300"
                  />
                );
              })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Total
            </span>
            <span className="text-sm font-bold text-slate-900 tabular-nums">
              {formatINR(totalSpent)}
            </span>
          </div>
        </div>

        {/* Category Progress List */}
        <div className="w-full space-y-2.5">
          {categoryStats.map((item) => {
            const meta = CATEGORIES.find((c) => c.id === item.category);
            const isSelected = activeCategoryFilter === item.category;

            return (
              <button
                key={item.category}
                type="button"
                onClick={() =>
                  onSelectCategory(isSelected ? 'All' : item.category)
                }
                className={`w-full text-left rounded-xl p-2 -mx-1 transition cursor-pointer ${
                  isSelected
                    ? 'bg-teal-50/80 ring-1 ring-teal-300'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-md ${
                        meta?.iconBgClass || 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <CategoryIcon category={item.category} className="w-3 h-3" />
                    </span>
                    {item.category}
                    {item.count > 0 && (
                      <span className="text-[11px] font-normal text-slate-400">
                        ({item.count})
                      </span>
                    )}
                  </span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {formatINR(item.total)}{' '}
                    <span className="text-[11px] font-medium text-slate-400">
                      ({item.share.toFixed(0)}%)
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      meta?.barClass || 'bg-slate-400'
                    }`}
                    style={{ width: `${Math.min(100, item.share)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
