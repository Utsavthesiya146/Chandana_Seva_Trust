import { ApiRequest, ApiResponse, setSecurityHeaders } from './_csrf';

export default function handler(_req: ApiRequest, res: ApiResponse): void {
  setSecurityHeaders(res);
  res.status(200).json({ status: 'ok' });
}
