import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectCategory,
  detectPaymentMode,
  extractAmount,
  extractDate,
  extractMerchant,
  parseUpiText,
} from '../src/utils/upiParser.js';

test('detectCategory classifies Indian student keywords accurately', () => {
  assert.equal(detectCategory('Swiggy order biryani').category, 'Food & Mess');
  assert.equal(detectCategory('Namma Metro Rail ticket').category, 'Travel/Transit');
  assert.equal(detectCategory('Campus Xerox & Spiral Bind').category, 'Academics/Books');
  assert.equal(detectCategory('Spotify Student Plan').category, 'Subscriptions');
  assert.equal(detectCategory('Flipkart USB-C cable').category, 'Shopping');
  assert.equal(detectCategory('Jio 5G Prepaid Recharge').category, 'Bills');
  assert.equal(detectCategory('Random transfer to friend').category, 'Miscellaneous');
});

test('word boundary rules avoid false positives like business -> bus', () => {
  assert.notEqual(detectCategory('Business strategy meetup').category, 'Travel/Transit');
  assert.equal(detectCategory('BMTC Bus pass').category, 'Travel/Transit');
});

test('extractAmount handles Rs, INR, ₹, and commas', () => {
  assert.equal(extractAmount('Rs.185.00 debited from A/c'), 185);
  assert.equal(extractAmount('Paid ₹1,250.50 to Hostel Mess'), 1250.5);
  assert.equal(extractAmount('INR 499 spent via UPI'), 499);
});

test('detectPaymentMode detects Indian UPI apps and cards', () => {
  assert.equal(detectPaymentMode('via UPI/PhonePe'), 'UPI - PhonePe');
  assert.equal(detectPaymentMode('Paid using Google Pay UPI'), 'UPI - GPay');
  assert.equal(detectPaymentMode('Paid via Paytm UPI'), 'UPI - Paytm');
  assert.equal(detectPaymentMode('HDFC Credit Card spent'), 'Card');
});

test('extractDate parses DD-MM-YY and DD-MM-YYYY formats', () => {
  assert.equal(extractDate('on 13-12-26 to VPA'), '2026-12-13');
  assert.equal(extractDate('on 05/01/2026 at Metro'), '2026-01-05');
});

test('parseUpiText extracts complete structured draft from realistic bank SMS', () => {
  const sms =
    'Rs.185.00 debited from A/c **4821 on 13-12-26 to VPA swiggy@axisbank (Swiggy) via UPI/PhonePe. Ref 6348192041.';
  const parsed = parseUpiText(sms);

  assert.equal(parsed.amount, 185);
  assert.equal(parsed.merchant, 'Swiggy');
  assert.equal(parsed.category, 'Food & Mess');
  assert.equal(parsed.paymentMode, 'UPI - PhonePe');
  assert.equal(parsed.date, '2026-12-13');
  assert.equal(parsed.notes, 'Ref: 6348192041');
});
