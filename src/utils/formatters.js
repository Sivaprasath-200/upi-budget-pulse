const inrIntegerFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats a numeric value in Indian Rupees (₹) using en-IN grouping.
 */
export function formatINR(value) {
  const num = Number(value) || 0;
  const hasFraction = Math.abs(num - Math.round(num)) > 0.001;
  return hasFraction
    ? inrDecimalFormatter.format(num)
    : inrIntegerFormatter.format(Math.round(num));
}

/**
 * Returns local YYYY-MM-DD for a Date object (defaults to today).
 */
export function toISODate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns YYYY-MM key from an ISO date string or Date.
 */
export function getMonthKey(input = new Date()) {
  if (typeof input === 'string' && /^\d{4}-\d{2}/.test(input)) {
    return input.slice(0, 7);
  }
  const date = input instanceof Date ? input : new Date(input);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

/**
 * Formats YYYY-MM as a human-friendly month label, e.g. "Dec 2026".
 */
export function formatMonthLabel(monthKey) {
  if (!monthKey || monthKey === 'all') return 'All Months';
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(year, (month || 1) - 1, 1);
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

/**
 * Formats YYYY-MM-DD as a compact Indian date label.
 */
export function formatShortDate(isoDate) {
  if (!isoDate) return '';
  const today = toISODate(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = toISODate(yesterdayDate);

  if (isoDate === today) return 'Today';
  if (isoDate === yesterday) return 'Yesterday';

  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, (month || 1) - 1, day || 1);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
