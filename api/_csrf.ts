import crypto from 'node:crypto';

const CSRF_SECRET = process.env.CSRF_SECRET || 'chandana-seva-trust-csrf-v1';
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000;

export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResponse {
  status(code: number): ApiResponse;
  json(data: unknown): void;
  setHeader(name: string, value: string): void;
}

export function setSecurityHeaders(res: ApiResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

export function createCsrfToken(): string {
  const nonce = crypto.randomBytes(16).toString('hex');
  const issuedAt = Date.now().toString(36);
  const payload = `${nonce}.${issuedAt}`;
  const signature = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(payload)
    .digest('hex');
  return `${payload}.${signature}`;
}

export function verifyCsrfToken(token: unknown): boolean {
  if (typeof token !== 'string') {
    return false;
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    return false;
  }
  const [nonce, issuedAtStr, signature] = parts;
  if (!nonce || !issuedAtStr || !signature) {
    return false;
  }
  const issuedAt = parseInt(issuedAtStr, 36);
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > TOKEN_TTL_MS) {
    return false;
  }
  const payload = `${nonce}.${issuedAtStr}`;
  const expected = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(payload)
    .digest('hex');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export function extractCsrfToken(req: ApiRequest, body: Record<string, unknown>): unknown {
  const headerVal = req.headers['x-csrf-token'];
  if (typeof headerVal === 'string' && headerVal) {
    return headerVal;
  }
  if (Array.isArray(headerVal) && headerVal[0]) {
    return headerVal[0];
  }
  return body._csrf;
}

export function parseJsonBody(req: ApiRequest): Record<string, unknown> {
  if (!req.body) {
    return {};
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return typeof parsed === 'object' && parsed !== null ? parsed : {};
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  return {};
}
