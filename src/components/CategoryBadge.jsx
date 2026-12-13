import React from 'react';
import {
  Utensils,
  TrainFront,
  BookOpen,
  Repeat,
  ShoppingBag,
  Receipt,
  Sparkles,
} from 'lucide-react';
import { CATEGORY_MAP } from '../constants/categories.js';

const CATEGORY_ICONS = {
  'Food & Mess': Utensils,
  'Travel/Transit': TrainFront,
  'Academics/Books': BookOpen,
  Subscriptions: Repeat,
  Shopping: ShoppingBag,
  Bills: Receipt,
  Miscellaneous: Sparkles,
};

export function CategoryIcon({ category, className = 'w-4 h-4' }) {
  const Icon = CATEGORY_ICONS[category] || Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

export default function CategoryBadge({ category, size = 'sm' }) {
  const meta = CATEGORY_MAP[category] || CATEGORY_MAP.Miscellaneous;
  const padding = size === 'xs' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${padding} ${meta.badgeClass}`}
    >
      <CategoryIcon category={meta.id} className="w-3.5 h-3.5 shrink-0" />
      <span>{meta.label}</span>
    </span>
  );
}
