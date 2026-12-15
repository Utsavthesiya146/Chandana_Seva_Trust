import { generateReferenceId, validateContactInput } from '../src/utils/validation';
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
      message: 'Security session expired. Please refresh and try submitting again.',
    });
    return;
  }

  const validation = validateContactInput({
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    phone: String(body.phone ?? ''),
    inquiryType: String(body.inquiryType ?? 'general'),
    message: String(body.message ?? ''),
  });

  if (!validation.valid) {
    res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields before submitting.',
      errors: validation.errors,
    });
    return;
  }

  const referenceId = generateReferenceId('CST');
  res.status(201).json({
    success: true,
    referenceId,
    message: `Thank you, ${validation.sanitized.name}. Your inquiry has been received by Chandana Seva Trust.`,
  });
}
