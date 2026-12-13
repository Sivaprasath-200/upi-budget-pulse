import { toISODate } from './formatters.js';

const CATEGORY_RULES = [
  {
    category: 'Food & Mess',
    keywords: [
      { term: 'swiggy', weight: 4 },
      { term: 'zomato', weight: 4 },
      { term: 'blinkit', weight: 3 },
      { term: 'zepto', weight: 3 },
      { term: 'instamart', weight: 3 },
      { term: 'bigbasket', weight: 3 },
      { term: 'mess', weight: 4, wordBoundary: true },
      { term: 'canteen', weight: 4 },
      { term: 'tiffin', weight: 4 },
      { term: 'chai', weight: 3, wordBoundary: true },
      { term: 'tea', weight: 2, wordBoundary: true },
      { term: 'coffee', weight: 3 },
      { term: 'cafe', weight: 3, wordBoundary: true },
      { term: 'bakery', weight: 3 },
      { term: 'biryani', weight: 4 },
      { term: 'dosa', weight: 3, wordBoundary: true },
      { term: 'samosa', weight: 3 },
      { term: 'maggi', weight: 3 },
      { term: 'pizza', weight: 3 },
      { term: 'burger', weight: 3 },
      { term: 'dominos', weight: 4 },
      { term: 'kfc', weight: 4, wordBoundary: true },
      { term: 'mcdonald', weight: 4 },
      { term: 'starbucks', weight: 4 },
      { term: 'dhaba', weight: 4 },
      { term: 'restaurant', weight: 3 },
      { term: 'snacks', weight: 3 },
      { term: 'lunch', weight: 3, wordBoundary: true },
      { term: 'dinner', weight: 3, wordBoundary: true },
      { term: 'breakfast', weight: 3 },
      { term: 'grocery', weight: 3 },
      { term: 'groceries', weight: 3 },
      { term: 'juice', weight: 3 },
      { term: 'food', weight: 2, wordBoundary: true },
      { term: 'milk', weight: 2, wordBoundary: true },
      { term: 'darshini', weight: 3 },
      { term: 'udupi', weight: 3 },
    ],
  },
  {
    category: 'Travel/Transit',
    keywords: [
      { term: 'metro', weight: 4, wordBoundary: true },
      { term: 'cmrl', weight: 4, wordBoundary: true },
      { term: 'dmrc', weight: 4, wordBoundary: true },
      { term: 'namma metro', weight: 4 },
      { term: 'bus', weight: 4, wordBoundary: true },
      { term: 'bmtc', weight: 4, wordBoundary: true },
      { term: 'dtc', weight: 4, wordBoundary: true },
      { term: 'ksrtc', weight: 4, wordBoundary: true },
      { term: 'redbus', weight: 4 },
      { term: 'auto', weight: 3, wordBoundary: true },
      { term: 'rickshaw', weight: 4 },
      { term: 'rapido', weight: 4 },
      { term: 'uber', weight: 4, wordBoundary: true },
      { term: 'ola', weight: 4, wordBoundary: true },
      { term: 'namma yatri', weight: 4 },
      { term: 'irctc', weight: 4 },
      { term: 'railway', weight: 4 },
      { term: 'train', weight: 3, wordBoundary: true },
      { term: 'cab', weight: 3, wordBoundary: true },
      { term: 'petrol', weight: 4 },
      { term: 'diesel', weight: 4 },
      { term: 'fuel', weight: 3, wordBoundary: true },
      { term: 'parking', weight: 3 },
      { term: 'toll', weight: 3, wordBoundary: true },
      { term: 'fastag', weight: 4 },
      { term: 'flight', weight: 3 },
      { term: 'indigo', weight: 3 },
      { term: 'ticket', weight: 2, wordBoundary: true },
      { term: 'travel', weight: 2, wordBoundary: true },
    ],
  },
  {
    category: 'Academics/Books',
    keywords: [
      { term: 'book', weight: 4 },
      { term: 'books', weight: 4 },
      { term: 'xerox', weight: 4 },
      { term: 'photocopy', weight: 4 },
      { term: 'printout', weight: 4 },
      { term: 'print', weight: 3, wordBoundary: true },
      { term: 'spiral bind', weight: 4 },
      { term: 'stationery', weight: 4 },
      { term: 'notebook', weight: 4 },
      { term: 'textbook', weight: 4 },
      { term: 'coursera', weight: 4 },
      { term: 'udemy', weight: 4 },
      { term: 'unacademy', weight: 4 },
      { term: 'physicswallah', weight: 4 },
      { term: 'nptel', weight: 4 },
      { term: 'exam', weight: 3, wordBoundary: true },
      { term: 'tuition', weight: 4 },
      { term: 'coaching', weight: 4 },
      { term: 'library', weight: 4 },
      { term: 'lab record', weight: 4 },
      { term: 'assignment', weight: 3 },
      { term: 'college', weight: 3, wordBoundary: true },
      { term: 'university', weight: 3 },
      { term: 'hackathon', weight: 3 },
      { term: 'workshop', weight: 3 },
      { term: 'gate', weight: 2, wordBoundary: true },
      { term: 'pen', weight: 2, wordBoundary: true },
      { term: 'calculator', weight: 3 },
    ],
  },
  {
    category: 'Subscriptions',
    keywords: [
      { term: 'netflix', weight: 5 },
      { term: 'spotify', weight: 5 },
      { term: 'youtube premium', weight: 5 },
      { term: 'yt premium', weight: 5 },
      { term: 'hotstar', weight: 5 },
      { term: 'jiohotstar', weight: 5 },
      { term: 'prime video', weight: 5 },
      { term: 'amazon prime', weight: 5 },
      { term: 'sonyliv', weight: 5 },
      { term: 'zee5', weight: 5 },
      { term: 'apple music', weight: 5 },
      { term: 'icloud', weight: 4 },
      { term: 'google one', weight: 4 },
      { term: 'chatgpt', weight: 4 },
      { term: 'openai', weight: 4 },
      { term: 'notion', weight: 4, wordBoundary: true },
      { term: 'canva', weight: 4 },
      { term: 'github', weight: 4 },
      { term: 'subscription', weight: 4 },
      { term: 'membership', weight: 3 },
      { term: 'gym', weight: 3, wordBoundary: true },
      { term: 'audible', weight: 4 },
    ],
  },
  {
    category: 'Shopping',
    keywords: [
      { term: 'amazon', weight: 3 },
      { term: 'flipkart', weight: 4 },
      { term: 'myntra', weight: 4 },
      { term: 'ajio', weight: 4, wordBoundary: true },
      { term: 'meesho', weight: 4 },
      { term: 'nykaa', weight: 4 },
      { term: 'decathlon', weight: 4 },
      { term: 'croma', weight: 4 },
      { term: 'dmart', weight: 4 },
      { term: 'zudio', weight: 4 },
      { term: 'westside', weight: 4 },
      { term: 'clothes', weight: 3 },
      { term: 'tshirt', weight: 3 },
      { term: 'shirt', weight: 3, wordBoundary: true },
      { term: 'jeans', weight: 3 },
      { term: 'shoes', weight: 3 },
      { term: 'footwear', weight: 3 },
      { term: 'backpack', weight: 3 },
      { term: 'earphones', weight: 4 },
      { term: 'headphones', weight: 4 },
      { term: 'charger', weight: 3 },
      { term: 'usb', weight: 3, wordBoundary: true },
      { term: 'mall', weight: 2, wordBoundary: true },
      { term: 'shopping', weight: 3 },
    ],
  },
  {
    category: 'Bills',
    keywords: [
      { term: 'recharge', weight: 5 },
      { term: 'jio', weight: 4, wordBoundary: true },
      { term: 'airtel', weight: 4 },
      { term: 'bsnl', weight: 4 },
      { term: 'vodafone', weight: 4 },
      { term: 'vi prepaid', weight: 4 },
      { term: 'wifi', weight: 4 },
      { term: 'wi-fi', weight: 4 },
      { term: 'broadband', weight: 4 },
      { term: 'act fibernet', weight: 4 },
      { term: 'electricity', weight: 5 },
      { term: 'bescom', weight: 5 },
      { term: 'tneb', weight: 5 },
      { term: 'power bill', weight: 4 },
      { term: 'water bill', weight: 4 },
      { term: 'gas cylinder', weight: 4 },
      { term: 'hostel rent', weight: 5 },
      { term: 'pg rent', weight: 5 },
      { term: 'rent', weight: 3, wordBoundary: true },
      { term: 'postpaid', weight: 4 },
      { term: 'prepaid', weight: 4 },
      { term: 'dth', weight: 4, wordBoundary: true },
      { term: 'tata play', weight: 4 },
      { term: 'bill', weight: 3, wordBoundary: true },
      { term: 'laundry', weight: 3 },
    ],
  },
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Classifies text into one of the 7 student budget categories.
 */
export function detectCategory(text = '') {
  const normalized = String(text).toLowerCase().trim();
  if (!normalized) {
    return { category: 'Miscellaneous', confidence: 0, matchedKeyword: null };
  }

  let bestCategory = 'Miscellaneous';
  let bestScore = 0;
  let matchedKeyword = null;

  for (const rule of CATEGORY_RULES) {
    let ruleScore = 0;
    let firstHit = null;

    for (const kw of rule.keywords) {
      const matched = kw.wordBoundary
        ? new RegExp(`\\b${escapeRegex(kw.term)}\\b`, 'i').test(normalized)
        : normalized.includes(kw.term);

      if (matched) {
        ruleScore += kw.weight;
        if (!firstHit) firstHit = kw.term;
      }
    }

    if (ruleScore > bestScore) {
      bestScore = ruleScore;
      bestCategory = rule.category;
      matchedKeyword = firstHit;
    }
  }

  return {
    category: bestCategory,
    confidence: Math.min(1, bestScore / 5),
    matchedKeyword,
  };
}

/**
 * Detects Indian UPI / payment mode from receipt or SMS text.
 */
export function detectPaymentMode(text = '') {
  const lower = String(text).toLowerCase();
  if (/gpay|google\s*pay|okaxis|okicici|okhdfcbank|oksbi/.test(lower)) {
    return 'UPI - GPay';
  }
  if (/phonepe|@ybl|@ibl|@axl/.test(lower)) {
    return 'UPI - PhonePe';
  }
  if (/paytm|@paytm|@ptyes|@ptsbi/.test(lower)) {
    return 'UPI - Paytm';
  }
  if (/bhim|@upi/.test(lower)) {
    return 'UPI - BHIM / Bank';
  }
  if (/\bcredit card\b|\bdebit card\b|\bhdfc.*card\b|\bsbi.*card\b|\bicici.*card\b|\bcard\b/.test(lower)) {
    return 'Card';
  }
  if (/\bcash\b/.test(lower)) {
    return 'Cash';
  }
  if (/\bupi\b|\bvpa\b|@/.test(lower)) {
    return 'UPI - Other';
  }
  return 'UPI - Other';
}

/**
 * Extracts monetary amount in INR from Indian bank/UPI SMS text.
 */
export function extractAmount(text = '') {
  const patterns = [
    /(?:rs\.?|inr|₹)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i,
    /([0-9][0-9,]*(?:\.[0-9]{1,2})?)\s*(?:rs\.?|inr|₹)/i,
    /(?:debited(?:\s+by)?|paid|sent|spent|amt(?:\s+of)?)\s*(?:rs\.?|inr|₹)?\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i,
  ];

  for (const regex of patterns) {
    const match = text.match(regex);
    if (match && match[1]) {
      const cleaned = match[1].replace(/,/g, '');
      const num = parseFloat(cleaned);
      if (Number.isFinite(num) && num > 0) {
        return Math.round(num * 100) / 100;
      }
    }
  }
  return null;
}

const MONTH_ABBR = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  sept: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

/**
 * Extracts a YYYY-MM-DD date from Indian SMS date formats if present.
 */
export function extractDate(text = '') {
  const isoMatch = text.match(/\b(20\d{2})[-/](\d{1,2})[-/](\d{1,2})\b/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }

  const dmyNumeric = text.match(/\b(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})\b/);
  if (dmyNumeric) {
    const day = Number(dmyNumeric[1]);
    const month = Number(dmyNumeric[2]);
    let year = Number(dmyNumeric[3]);
    if (year < 100) year += 2000;
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  const dmyNamed = text.match(/\b(\d{1,2})[-\s](Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*[-\s,]*(20\d{2}|\d{2})?\b/i);
  if (dmyNamed) {
    const day = Number(dmyNamed[1]);
    const month = MONTH_ABBR[dmyNamed[2].toLowerCase()];
    let year = dmyNamed[3] ? Number(dmyNamed[3]) : new Date().getFullYear();
    if (year < 100) year += 2000;
    if (month && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  return toISODate(new Date());
}

function titleCaseClean(raw) {
  return raw
    .replace(/[._-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Extracts merchant or recipient name from an Indian UPI / bank SMS.
 */
export function extractMerchant(text = '') {
  // 1. VPA followed by name in parentheses: "VPA swiggy@axisbank (Swiggy)"
  const vpaParen = text.match(/vpa\s+[\w.-]+@[\w.-]+\s*\(([^)]+)\)/i);
  if (vpaParen && vpaParen[1]) {
    return titleCaseClean(vpaParen[1]);
  }

  // 2. "to <Merchant> via/on/using/ref/."
  const toPattern = text.match(
    /(?:\bto\b|\btowards\b|\bat\b)\s+(?!a\/c|account|vpa\s+[\w.-]+@)([A-Za-z0-9&'.,\- ]{2,45}?)(?=\s+(?:via|on|using|for|from|ref|upi|txn|if not|bal|avl|;|\.)|$)/i
  );
  if (toPattern && toPattern[1]) {
    const candidate = toPattern[1].replace(/^vpa\s+/i, '').trim();
    if (candidate && !/^\d+$/.test(candidate)) {
      return titleCaseClean(candidate);
    }
  }

  // 3. Fallback VPA handle: "swiggy@axisbank" -> "Swiggy"
  const vpaHandle = text.match(/\b([a-zA-Z0-9._-]{2,})@[a-zA-Z0-9.-]+\b/);
  if (vpaHandle && vpaHandle[1]) {
    const handle = vpaHandle[1].replace(/\d+$/, '');
    if (handle.length >= 2) {
      return titleCaseClean(handle);
    }
  }

  // 4. Short plain note like "Swiggy biryani 240" -> strip numbers and currency
  const stripped = text
    .replace(/(?:rs\.?|inr|₹)\s*[0-9,]+(?:\.[0-9]{1,2})?/gi, '')
    .replace(/\b\d+(?:\.\d{1,2})?\b/g, '')
    .replace(/\b(paid|sent|spent|debited|via|upi|gpay|phonepe|paytm|to|at|for|on)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (stripped.length >= 2 && stripped.length <= 45) {
    return titleCaseClean(stripped);
  }

  return '';
}

/**
 * Full UPI/Bank SMS & receipt parser returning structured transaction draft.
 */
export function parseUpiText(rawText = '') {
  const text = String(rawText).trim();
  if (!text) {
    return {
      amount: null,
      merchant: '',
      category: 'Miscellaneous',
      paymentMode: 'UPI - Other',
      date: toISODate(new Date()),
      notes: '',
      confidence: 0,
      matchedKeyword: null,
    };
  }

  const amount = extractAmount(text);
  const merchant = extractMerchant(text);
  const paymentMode = detectPaymentMode(text);
  const date = extractDate(text);
  const categoryResult = detectCategory(`${merchant} ${text}`);

  const refMatch = text.match(/(?:ref(?:\s*no\.?)?|utr|txn\s*id)[:\s#-]*([A-Za-z0-9]{6,})/i);
  const notes = refMatch ? `Ref: ${refMatch[1]}` : 'Parsed from UPI receipt/SMS';

  return {
    amount,
    merchant: merchant || 'UPI Merchant',
    category: categoryResult.category,
    paymentMode,
    date,
    notes,
    confidence: categoryResult.confidence,
    matchedKeyword: categoryResult.matchedKeyword,
  };
}
