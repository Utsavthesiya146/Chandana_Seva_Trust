import { ApiRequest, ApiResponse, createCsrfToken, setSecurityHeaders } from './_csrf';

export default function handler(req: ApiRequest, res: ApiResponse): void {
  setSecurityHeaders(res);
  if (req.method !== 'GET') {
    res.status(405).json({ success: false, message: 'Method not allowed.' });
    return;
  }
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ csrfToken: createCsrfToken() });
}
