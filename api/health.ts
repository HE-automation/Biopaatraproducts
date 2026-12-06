import type { IncomingMessage, ServerResponse } from 'node:http';
import { isResendConfigured, resolveProductionSiteUrl } from './_lib/resendClient.ts';

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

function sendJson(res: VercelLikeResponse, statusCode: number, payload: unknown): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode);
    res.json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

/**
 * Lightweight readiness probe for Vercel deployment verification.
 * Exposes boolean capability flags only—never secrets, keys, or URLs.
 */
export default function handler(req: IncomingMessage, res: VercelLikeResponse): void {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  const persistenceConfigured = Boolean(
    (process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) ||
      process.env.ENQUIRY_STORAGE_WEBHOOK_URL?.trim()
  );
  const emailConfigured = isResendConfigured();
  const webhookSecretConfigured = Boolean(process.env.RESEND_WEBHOOK_SECRET?.trim());
  const turnstileConfigured = Boolean(process.env.TURNSTILE_SECRET_KEY?.trim());
  const canonicalSiteUrlConfigured = Boolean(resolveProductionSiteUrl());
  const deploymentEnv = process.env.VERCEL_ENV || 'local';
  const rateLimitMode =
    process.env.UPSTASH_REDIS_REST_URL?.trim() && process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
      ? 'upstash-redis'
      : 'in-memory';

  sendJson(res, 200, {
    ok: true,
    service: 'biopaatra-enquiries',
    deploymentEnv,
    readyForLiveSubmissions: persistenceConfigured || emailConfigured,
    capabilities: {
      persistenceConfigured,
      emailConfigured,
      webhookSecretConfigured,
      turnstileConfigured,
      canonicalSiteUrlConfigured,
      rateLimitMode,
    },
  });
}
