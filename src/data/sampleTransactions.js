import { toISODate } from '../utils/formatters.js';

function dayInCurrentMonth(daysAgo) {
  const now = new Date();
  const targetDay = Math.max(1, now.getDate() - daysAgo);
  return toISODate(new Date(now.getFullYear(), now.getMonth(), targetDay));
}

export const SAMPLE_STUDENT_BUDGET = 7500;

export function createSampleStudentTransactions() {
  const items = [
    {
      merchant: 'Hostel Mess Monthly Extra',
      amount: 1450,
      category: 'Food & Mess',
      paymentMode: 'UPI - GPay',
      daysAgo: 10,
      notes: 'Special dinner & evening snacks pass',
    },
    {
      merchant: 'Jio 5G Prepaid Recharge',
      amount: 349,
      category: 'Bills',
      paymentMode: 'UPI - PhonePe',
      daysAgo: 9,
      notes: '28 days 2GB/day student plan',
    },
    {
      merchant: 'Metro Smart Card Top-up',
      amount: 500,
      category: 'Travel/Transit',
      paymentMode: 'UPI - Paytm',
      daysAgo: 8,
      notes: 'College commute pass',
    },
    {
      merchant: 'Campus Xerox & Spiral Bind',
      amount: 185,
      category: 'Academics/Books',
      paymentMode: 'UPI - GPay',
      daysAgo: 7,
      notes: 'DBMS & OS lab manuals printed',
    },
    {
      merchant: 'Swiggy - Late Night Bowl',
      amount: 265,
      category: 'Food & Mess',
      paymentMode: 'UPI - PhonePe',
      daysAgo: 6,
      notes: 'Exam prep midnight meal',
    },
    {
      merchant: 'Spotify Student Plan',
      amount: 59,
      category: 'Subscriptions',
      paymentMode: 'UPI - GPay',
      daysAgo: 6,
      notes: 'Monthly auto-mandate',
    },
    {
      merchant: 'Raju Chai & Samosa',
      amount: 45,
      category: 'Food & Mess',
      paymentMode: 'UPI - Paytm',
      daysAgo: 5,
      notes: 'Post-lecture tea break with friends',
    },
    {
      merchant: 'GATE & DSA Reference Book',
      amount: 680,
      category: 'Academics/Books',
      paymentMode: 'UPI - GPay',
      daysAgo: 4,
      notes: 'Ordered from campus book depot',
    },
    {
      merchant: 'Rapido Bike to Library',
      amount: 68,
      category: 'Travel/Transit',
      paymentMode: 'UPI - PhonePe',
      daysAgo: 4,
      notes: 'Missed morning college bus',
    },
    {
      merchant: 'PG Wi-Fi Split Bill',
      amount: 450,
      category: 'Bills',
      paymentMode: 'UPI - BHIM / Bank',
      daysAgo: 3,
      notes: 'Shared ACT Fibernet bill (1/3 share)',
    },
    {
      merchant: 'Zomato - Group Study Pizza',
      amount: 420,
      category: 'Food & Mess',
      paymentMode: 'UPI - GPay',
      daysAgo: 2,
      notes: 'Hackathon prep team snack',
    },
    {
      merchant: 'Flipkart - USB-C Fast Cable',
      amount: 399,
      category: 'Shopping',
      paymentMode: 'UPI - PhonePe',
      daysAgo: 2,
      notes: 'Replacement Type-C cable for laptop',
    },
    {
      merchant: 'Blinkit - Coffee & Maggi',
      amount: 148,
      category: 'Food & Mess',
      paymentMode: 'UPI - Paytm',
      daysAgo: 1,
      notes: 'Hostel room night stock',
    },
    {
      merchant: 'Auto Rickshaw from Station',
      amount: 95,
      category: 'Travel/Transit',
      paymentMode: 'UPI - GPay',
      daysAgo: 1,
      notes: 'Evening ride back to hostel',
    },
    {
      merchant: 'College Canteen Cold Coffee',
      amount: 70,
      category: 'Food & Mess',
      paymentMode: 'UPI - GPay',
      daysAgo: 0,
      notes: 'Between afternoon lectures',
    },
    {
      merchant: 'Netflix Mobile Plan',
      amount: 149,
      category: 'Subscriptions',
      paymentMode: 'Card',
      daysAgo: 0,
      notes: 'Weekend streaming plan',
    },
  ];

  return items.map((item, idx) => ({
    id: `sample-${Date.now()}-${idx}`,
    merchant: item.merchant,
    amount: item.amount,
    category: item.category,
    paymentMode: item.paymentMode,
    date: dayInCurrentMonth(item.daysAgo),
    notes: item.notes,
    createdAt: Date.now() - idx * 60000,
  }));
}

export const SAMPLE_SMS_PRESETS = [
  {
    label: 'Swiggy PhonePe SMS',
    text: 'Rs.185.00 debited from A/c **4821 on 13-12-26 to VPA swiggy@axisbank (Swiggy) via UPI/PhonePe. Ref 6348192041.',
  },
  {
    label: 'Metro GPay Receipt',
    text: 'Paid ₹45.00 to Namma Metro Rail via Google Pay UPI. Txn ID 4189023411.',
  },
  {
    label: 'Campus Books SMS',
    text: 'INR 540.00 debited towards Campus Book Depot & Xerox via Paytm UPI. Ref No 902318471.',
  },
  {
    label: 'Jio Recharge Alert',
    text: 'Rs 299 spent on UPI for Jio Prepaid Recharge on 12-12-2026 via BHIM UPI.',
  },
];
