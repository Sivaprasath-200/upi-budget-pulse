export const CATEGORIES = [
  {
    id: 'Food & Mess',
    label: 'Food & Mess',
    color: '#F97316', // orange-500
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
    barClass: 'bg-orange-500',
    iconBgClass: 'bg-orange-100 text-orange-600',
    description: 'Hostel mess, canteen, chai, Swiggy, Zomato & groceries',
  },
  {
    id: 'Travel/Transit',
    label: 'Travel/Transit',
    color: '#0EA5E9', // sky-500
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    barClass: 'bg-sky-500',
    iconBgClass: 'bg-sky-100 text-sky-600',
    description: 'Metro, local bus, auto, Rapido, Uber & train tickets',
  },
  {
    id: 'Academics/Books',
    label: 'Academics/Books',
    color: '#6366F1', // indigo-500
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    barClass: 'bg-indigo-500',
    iconBgClass: 'bg-indigo-100 text-indigo-600',
    description: 'Textbooks, Xerox/prints, stationery, courses & exam fees',
  },
  {
    id: 'Subscriptions',
    label: 'Subscriptions',
    color: '#A855F7', // purple-500
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
    barClass: 'bg-purple-500',
    iconBgClass: 'bg-purple-100 text-purple-600',
    description: 'Netflix, Spotify Student, YouTube Premium & cloud tools',
  },
  {
    id: 'Shopping',
    label: 'Shopping',
    color: '#EC4899', // pink-500
    badgeClass: 'bg-pink-50 text-pink-700 border-pink-200',
    barClass: 'bg-pink-500',
    iconBgClass: 'bg-pink-100 text-pink-600',
    description: 'Amazon, Flipkart, Myntra, gadgets & hostel essentials',
  },
  {
    id: 'Bills',
    label: 'Bills',
    color: '#14B8A6', // teal-500
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    barClass: 'bg-teal-500',
    iconBgClass: 'bg-teal-100 text-teal-600',
    description: 'Jio/Airtel recharge, Wi-Fi, PG rent, electricity & utilities',
  },
  {
    id: 'Miscellaneous',
    label: 'Miscellaneous',
    color: '#64748B', // slate-500
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    barClass: 'bg-slate-500',
    iconBgClass: 'bg-slate-100 text-slate-600',
    description: 'Other everyday UPI transfers and ad-hoc expenses',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
);

export const PAYMENT_MODES = [
  'UPI - GPay',
  'UPI - PhonePe',
  'UPI - Paytm',
  'UPI - BHIM / Bank',
  'UPI - Other',
  'Card',
  'Cash',
];

export const DEFAULT_MONTHLY_BUDGET = 8000;
