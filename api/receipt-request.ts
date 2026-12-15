import { generateReferenceId, validateReceiptInput } from '../src/utils/validation';
import {
  ApiRequest,
  ApiResponse,
  extractCsrfToken,
  parseJsonBody,
  setSecurityHeaders,
  verifyCsrfToken,
} from './_csrf';

export default function handler(req: ApiRequest, res: ApiResponse): void {
  setSecurityHeaders(res);
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Method not allowed.' });
    return;
  }

  const body = parseJsonBody(req);
  const csrfToken = extractCsrfToken(req, body);
  if (!verifyCsrfToken(csrfToken)) {
    res.status(403).json({
      success: false,
      message: 'Security session expired. Please refresh and try again.',
    });
    return;
  }

  const validation = validateReceiptInput({
    donorName: String(body.donorName ?? ''),
    email: String(body.email ?? ''),
    phone: String(body.phone ?? ''),
    amount: (body.amount as string | number) ?? '',
    transactionRef: String(body.transactionRef ?? ''),
    panNumber: body.panNumber ? String(body.panNumber) : undefined,
  });

  if (!validation.valid) {
    res.status(400).json({
      success: false,
      message: 'Please review the receipt request details.',
      errors: validation.errors,
    });
    return;
  }

  const referenceId = generateReferenceId('80G');
  res.status(201).json({
    success: true,
    referenceId,
    message: `80G receipt verification request logged for UTR ${validation.sanitized.transactionRef}.`,
  });
}
