import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUpiDeepLink,
  isValidPhone,
  normalizePhoneDigits,
  validateContactInput,
  validateReceiptInput,
} from './validation';

test('normalizePhoneDigits strips country code and leading zero', () => {
  assert.equal(normalizePhoneDigits('+91 97393 43808'), '9739343808');
  assert.equal(normalizePhoneDigits('09739343808'), '9739343808');
  assert.equal(normalizePhoneDigits('97393-43808'), '9739343808');
});

test('isValidPhone accepts valid Indian mobile numbers and rejects short values', () => {
  assert.equal(isValidPhone('9739343808'), true);
  assert.equal(isValidPhone('+91 9739343808'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('validateContactInput validates and sanitizes valid submissions', () => {
  const result = validateContactInput({
    name: '  Ramesh Gowda <b>Test</b> ',
    email: 'Ramesh@Example.org',
    phone: '+91 97393 43808',
    inquiryType: 'volunteer',
    message: 'I would like to volunteer for the next school sweater distribution in Chikkamagaluru.',
  });

  assert.equal(result.valid, true);
  assert.equal(result.sanitized.name, 'Ramesh Gowda Test');
  assert.equal(result.sanitized.email, 'ramesh@example.org');
  assert.equal(result.sanitized.phone, '9739343808');
});

test('validateContactInput flags empty or invalid fields', () => {
  const result = validateContactInput({
    name: 'A',
    email: 'invalid-email',
    phone: '999',
    inquiryType: 'unknown',
    message: 'hi',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.inquiryType);
  assert.ok(result.errors.message);
});

test('validateReceiptInput verifies UTR, amount, and optional PAN format', () => {
  const validResult = validateReceiptInput({
    donorName: 'Priya Nair',
    email: 'priya@example.com',
    phone: '9845012345',
    amount: 2500,
    transactionRef: '412345678901',
    panNumber: 'abcde1234f',
  });
  assert.equal(validResult.valid, true);
  assert.equal(validResult.sanitized.panNumber, 'ABCDE1234F');

  const badPan = validateReceiptInput({
    donorName: 'Priya Nair',
    email: 'priya@example.com',
    phone: '9845012345',
    amount: 500,
    transactionRef: '412345678901',
    panNumber: 'BADPAN',
  });
  assert.equal(badPan.valid, false);
  assert.ok(badPan.errors.panNumber);
});

test('buildUpiDeepLink constructs a properly encoded UPI intent URI', () => {
  const uri = buildUpiDeepLink({
    vpa: 'MSCHANDANASEVATRUST.eazypay@icici',
    payeeName: 'M/S. CHANDANA SEVA TRUST',
    amount: 1000,
    note: 'School Support',
  });
  assert.ok(uri.startsWith('upi://pay?'));
  assert.ok(uri.includes('pa=MSCHANDANASEVATRUST.eazypay%40icici'));
  assert.ok(uri.includes('am=1000'));
  assert.ok(uri.includes('cu=INR'));
});
