import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  generateReferenceId,
  validateContactInput,
  validateReceiptInput,
} from './src/utils/validation';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const CSRF_SECRET = process.env.CSRF_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000;

interface StoredContact {
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
  submittedAt: string;
}

interface StoredReceiptRequest {
  referenceId: string;
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  transactionRef: string;
  panNumber?: string;
  submittedAt: string;
}

const contactSubmissions: StoredContact[] = [];
const receiptRequests: StoredReceiptRequest[] = [];

function createCsrfToken(): string {
  const nonce = crypto.randomBytes(16).toString('hex');
  const issuedAt = Date.now().toString(36);
  const payload = `${nonce}.${issuedAt}`;
  const signature = crypto
    .createHmac('sha256', CSRF_SECRET)
    .update(payload)
    .digest('hex');
  return `${payload}.${signature}`;
}

function verifyCsrfToken(token: unknown): boolean {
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: false, limit: '100kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/csrf-token', (_req, res) => {
    const token = createCsrfToken();
    res.json({ csrfToken: token });
  });

  const serveZipArchive = (_req: express.Request, res: express.Response) => {
    const zipPath = path.resolve(__dirname, 'exports', 'chandana-seva-trust-website.zip');
    if (!fs.existsSync(zipPath)) {
      res.status(404).json({
        success: false,
        message: 'Export archive is being prepared. Please rebuild exports first.',
      });
      return;
    }
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="chandana-seva-trust-website.zip"');
    res.sendFile(zipPath);
  };

  app.get('/chandana-seva-trust-website.zip', serveZipArchive);
  app.get('/api/download-zip', serveZipArchive);
  app.use('/export-preview', express.static(path.resolve(__dirname, 'exports', 'website-html')));

  app.get('/download', (_req, res) => {
    const zipPath = path.resolve(__dirname, 'exports', 'chandana-seva-trust-website.zip');
    const sizeMb = fs.existsSync(zipPath)
      ? `${(fs.statSync(zipPath).size / (1024 * 1024)).toFixed(1)} MB`
      : 'Unavailable';
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Download Chandana Seva Trust Website Package (.ZIP)</title>
    <style>
      body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #FAF8F3; color: #0E1E14; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
      .card { max-width: 560px; width: 100%; background: #fff; border: 1px solid #DED6C8; border-radius: 16px; padding: 32px; box-shadow: 0 20px 44px -20px rgba(14,30,20,0.2); }
      .kicker { font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #14532D; margin: 0 0 8px; }
      h1 { font-size: 26px; margin: 0 0 12px; line-height: 1.2; }
      p { color: #45564A; line-height: 1.6; font-size: 15px; margin: 0 0 16px; }
      ul { color: #0E1E14; font-size: 14px; line-height: 1.6; padding-left: 20px; margin: 0 0 24px; }
      .actions { display: flex; flex-wrap: wrap; gap: 12px; }
      .btn { display: inline-flex; align-items: center; justify-content: center; padding: 12px 20px; border-radius: 10px; font-weight: 600; font-size: 14px; text-decoration: none; }
      .btn-primary { background: #EA580C; color: #fff; }
      .btn-secondary { border: 1px solid #D4DFCE; color: #14532D; background: #EFF5EC; }
    </style>
  </head>
  <body>
    <main class="card">
      <p class="kicker">Chandana Seva Trust · Export Bundle</p>
      <h1>Complete Website &amp; HTML Package</h1>
      <p>Download the complete ZIP archive (${sizeMb}) containing both the ready-to-host standalone HTML5 website and the full source project.</p>
      <ul>
        <li><strong>website-html/</strong> — Static <code>index.html</code>, compiled <code>styles.css</code>, <code>app.js</code>, and all images &amp; videos.</li>
        <li><strong>source-project/</strong> — Complete React, TypeScript, Vite, Tailwind, and Express source code.</li>
      </ul>
      <div class="actions">
        <a class="btn btn-primary" href="/chandana-seva-trust-website.zip" download="chandana-seva-trust-website.zip">Download Complete ZIP (${sizeMb})</a>
        <a class="btn btn-secondary" href="/">Back to Website</a>
      </div>
    </main>
  </body>
</html>`);
  });

  app.post('/api/contact', (req, res) => {
    const csrfToken = req.header('X-CSRF-Token') || req.body?._csrf;
    if (!verifyCsrfToken(csrfToken)) {
      res.status(403).json({
        success: false,
        message: 'Security session expired. Please refresh and try submitting again.',
      });
      return;
    }

    const validation = validateContactInput(req.body ?? {});
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields before submitting.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = generateReferenceId('CST');
    const record: StoredContact = {
      referenceId,
      name: validation.sanitized.name,
      email: validation.sanitized.email,
      phone: validation.sanitized.phone,
      inquiryType: String(validation.sanitized.inquiryType),
      message: validation.sanitized.message,
      submittedAt: new Date().toISOString(),
    };
    contactSubmissions.push(record);

    res.status(201).json({
      success: true,
      referenceId,
      message: `Thank you, ${record.name}. Your inquiry has been received by Chandana Seva Trust.`,
    });
  });

  app.post('/api/receipt-request', (req, res) => {
    const csrfToken = req.header('X-CSRF-Token') || req.body?._csrf;
    if (!verifyCsrfToken(csrfToken)) {
      res.status(403).json({
        success: false,
        message: 'Security session expired. Please refresh and try again.',
      });
      return;
    }

    const validation = validateReceiptInput(req.body ?? {});
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        message: 'Please review the receipt request details.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = generateReferenceId('80G');
    const record: StoredReceiptRequest = {
      referenceId,
      donorName: validation.sanitized.donorName,
      email: validation.sanitized.email,
      phone: validation.sanitized.phone,
      amount: Number(validation.sanitized.amount),
      transactionRef: validation.sanitized.transactionRef,
      panNumber: validation.sanitized.panNumber,
      submittedAt: new Date().toISOString(),
    };
    receiptRequests.push(record);

    res.status(201).json({
      success: true,
      referenceId,
      message: `80G receipt verification request logged for UTR ${record.transactionRef}.`,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chandana Seva Trust server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
