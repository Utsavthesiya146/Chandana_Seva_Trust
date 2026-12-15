export type InquiryType = 'volunteer' | 'donation' | 'school-support' | 'general';

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  inquiryType: InquiryType | string;
  message: string;
}

export interface ReceiptFormInput {
  donorName: string;
  email: string;
  phone: string;
  amount: string | number;
  transactionRef: string;
  panNumber?: string;
}

export interface ValidationResult<T> {
  valid: boolean;
  errors: Record<string, string>;
  sanitized: T;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const ALLOWED_INQUIRY_TYPES: readonly InquiryType[] = [
  'volunteer',
  'donation',
  'school-support',
  'general',
];

export function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, '').trim();
}

export function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidPhone(raw: string): boolean {
  const normalized = normalizePhoneDigits(raw);
  return /^[6-9][0-9]{9}$/.test(normalized) || /^[1-9][0-9]{9,14}$/.test(raw.replace(/\D/g, ''));
}

export function validateContactInput(input: ContactFormInput): ValidationResult<ContactFormInput> {
  const name = stripHtml(String(input.name ?? ''));
  const email = stripHtml(String(input.email ?? '')).toLowerCase();
  const phone = stripHtml(String(input.phone ?? ''));
  const rawType = stripHtml(String(input.inquiryType ?? 'general')).toLowerCase();
  const inquiryType: InquiryType = ALLOWED_INQUIRY_TYPES.includes(rawType as InquiryType)
    ? (rawType as InquiryType)
    : 'general';
  const message = stripHtml(String(input.message ?? ''));

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Please enter your full name (2 to 80 characters).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!ALLOWED_INQUIRY_TYPES.includes(rawType as InquiryType)) {
    errors.inquiryType = 'Please choose a valid inquiry category.';
  }

  if (message.length < 10 || message.length > 1000) {
    errors.message = 'Please enter a message between 10 and 1000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      email,
      phone: normalizePhoneDigits(phone),
      inquiryType,
      message,
    },
  };
}

export function validateReceiptInput(input: ReceiptFormInput): ValidationResult<ReceiptFormInput> {
  const donorName = stripHtml(String(input.donorName ?? ''));
  const email = stripHtml(String(input.email ?? '')).toLowerCase();
  const phone = stripHtml(String(input.phone ?? ''));
  const amountNum = Number(input.amount);
  const transactionRef = stripHtml(String(input.transactionRef ?? '')).toUpperCase();
  const panNumber = stripHtml(String(input.panNumber ?? '')).toUpperCase();

  const errors: Record<string, string> = {};

  if (donorName.length < 2 || donorName.length > 80) {
    errors.donorName = 'Please enter the donor name (2 to 80 characters).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address for the receipt.';
  }

  if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!Number.isFinite(amountNum) || amountNum < 100 || amountNum > 10000000) {
    errors.amount = 'Please enter a valid contribution amount (minimum INR 100).';
  }

  if (!/^[A-Z0-9-]{6,40}$/.test(transactionRef)) {
    errors.transactionRef = 'Enter a valid UPI UTR or bank transaction reference (6-40 characters).';
  }

  if (panNumber && !PAN_REGEX.test(panNumber)) {
    errors.panNumber = 'PAN must follow the standard 10-character format (e.g., ABCDE1234F).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      donorName,
      email,
      phone: normalizePhoneDigits(phone),
      amount: Math.round(amountNum),
      transactionRef,
      panNumber: panNumber || undefined,
    },
  };
}

export function buildUpiDeepLink(params: {
  vpa: string;
  payeeName: string;
  amount?: number;
  note?: string;
}): string {
  const query = new URLSearchParams({
    pa: params.vpa,
    pn: params.payeeName,
    cu: 'INR',
  });
  if (params.amount && Number.isFinite(params.amount) && params.amount > 0) {
    query.set('am', String(Math.round(params.amount)));
  }
  if (params.note) {
    query.set('tn', params.note.slice(0, 60));
  }
  return `upi://pay?${query.toString()}`;
}

export function generateReferenceId(prefix: string): string {
  const ts = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${ts}-${rand}`;
}
