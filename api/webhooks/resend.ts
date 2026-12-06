import type { IncomingMessage, ServerResponse } from 'node:http';
import { Resend } from 'resend';
import {
  hashEmailForLog,
  recordSuppressedRecipient,
  recordWebhookEventInSupabase,
  updateEmailMessageStatusInSupabase,
  type EmailDeliveryStatus,
} from '../_lib/resendClient.ts';

/**
 * Instructs Vercel Node runtime not to pre-parse the body so cryptographic
 * Svix/Resend signature verification runs over the exact raw request bytes.
 */
export const config = {
  api: {
    bodyParser: false,
  },
};

export interface WebhookRequest extends IncomingMessage {
  body?: unknown;
}

export interface WebhookResponse extends ServerResponse {
  status?: (code: number) => WebhookResponse;
  json?: (payload: unknown) => void;
}

const MAX_WEBHOOK_BYTES = 64 * 1024;
const PROCESSED_SVIX_TTL_MS = 24 * 60 * 60 * 1000;
const processedSvixIds = new Map<string, number>();

/**
 * Exposed strictly for automated QA tests.
 */
export function resetWebhookStoreForTest(): void {
  processedSvixIds.clear();
}

function sendJson(res: WebhookResponse, statusCode: number, payload: unknown): void {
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

function getHeader(req: WebhookRequest, name: string): string {
  const raw = req.headers[name.toLowerCase()];
  if (Array.isArray(raw)) return raw[0] ?? '';
  return typeof raw === 'string' ? raw : '';
}

async function readRawBody(
  req: WebhookRequest
): Promise<{ ok: true; raw: string } | { ok: false; status: number; code: string }> {
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_WEBHOOK_BYTES) {
      return { ok: false, status: 413, code: 'PAYLOAD_TOO_LARGE' };
    }
    return { ok: true, raw: req.body };
  }
  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > MAX_WEBHOOK_BYTES) {
      return { ok: false, status: 413, code: 'PAYLOAD_TOO_LARGE' };
    }
    return { ok: true, raw: req.body.toString('utf8') };
  }
  if (req.body !== undefined && req.body !== null) {
    // Reject pre-parsed objects because signature verification requires exact raw bytes
    return { ok: false, status: 400, code: 'RAW_BODY_REQUIRED' };
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    const finish = (
      result: { ok: true; raw: string } | { ok: false; status: number; code: string }
    ) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, 'utf8');
      totalBytes += buf.length;
      if (totalBytes > MAX_WEBHOOK_BYTES) {
        finish({ ok: false, status: 413, code: 'PAYLOAD_TOO_LARGE' });
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (settled) return;
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) {
        finish({ ok: false, status: 400, code: 'EMPTY_BODY' });
        return;
      }
      finish({ ok: true, raw });
    });

    req.on('error', () => {
      finish({ ok: false, status: 400, code: 'BODY_READ_ERROR' });
    });
  });
}

export function mapResendWebhookEventToStatus(eventType: string): EmailDeliveryStatus | null {
  switch (eventType) {
    case 'email.sent':
      return 'sent';
    case 'email.delivered':
      return 'delivered';
    case 'email.delivery_delayed':
      return 'delivery_delayed';
    case 'email.bounced':
      return 'bounced';
    case 'email.complained':
      return 'complained';
    case 'email.suppressed':
      return 'suppressed';
    case 'email.failed':
      return 'failed';
    default:
      return null;
  }
}

function markSvixIdProcessed(svixId: string): boolean {
  const now = Date.now();
  const existing = processedSvixIds.get(svixId);
  if (existing && existing > now) {
    return true; // Duplicate delivery
  }
  processedSvixIds.set(svixId, now + PROCESSED_SVIX_TTL_MS);
  if (processedSvixIds.size > 2000) {
    for (const [k, exp] of processedSvixIds.entries()) {
      if (exp <= now) processedSvixIds.delete(k);
    }
  }
  return false;
}

export default async function handler(
  req: WebhookRequest,
  res: WebhookResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED' });
    return;
  }

  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    // Never accept unsigned/unverified webhooks when secret is missing
    sendJson(res, 503, {
      ok: false,
      code: 'WEBHOOK_SECRET_NOT_CONFIGURED',
    });
    return;
  }

  const svixId = getHeader(req, 'svix-id').trim();
  const svixTimestamp = getHeader(req, 'svix-timestamp').trim();
  const svixSignature = getHeader(req, 'svix-signature').trim();

  if (!svixId || !svixTimestamp || !svixSignature) {
    sendJson(res, 400, {
      ok: false,
      code: 'MISSING_SIGNATURE_HEADERS',
    });
    return;
  }

  const rawBodyResult = await readRawBody(req);
  if (!rawBodyResult.ok) {
    sendJson(res, rawBodyResult.status, {
      ok: false,
      code: rawBodyResult.code,
    });
    return;
  }

  // Verify signature using the official Resend SDK (Svix HMAC-SHA256 verification)
  const verifier = new Resend(process.env.RESEND_API_KEY?.trim() || 're_webhook_verify_only');
  let verifiedEvent: {
    type?: string;
    created_at?: string;
    data?: {
      email_id?: string;
      to?: string[];
    };
  };

  try {
    verifiedEvent = verifier.webhooks.verify({
      payload: rawBodyResult.raw,
      headers: {
        id: svixId,
        timestamp: svixTimestamp,
        signature: svixSignature,
      },
      webhookSecret,
    }) as typeof verifiedEvent;
  } catch {
    console.warn(
      JSON.stringify({
        event: 'resend_webhook_invalid_signature',
        svixId,
      })
    );
    sendJson(res, 400, {
      ok: false,
      code: 'INVALID_SIGNATURE',
    });
    return;
  }

  const eventType = String(verifiedEvent.type ?? '');
  const mappedStatus = mapResendWebhookEventToStatus(eventType);

  if (!mappedStatus) {
    sendJson(res, 200, {
      ok: true,
      ignored: true,
      eventType,
    });
    return;
  }

  // Idempotent duplicate-event check (in-memory + Supabase unique svix_id)
  const memoryDuplicate = markSvixIdProcessed(svixId);
  if (memoryDuplicate) {
    sendJson(res, 200, {
      ok: true,
      duplicate: true,
      eventType,
      mappedStatus,
    });
    return;
  }

  const emailId = verifiedEvent.data?.email_id ?? '';
  const recipients = Array.isArray(verifiedEvent.data?.to)
    ? verifiedEvent.data.to.filter((r): r is string => typeof r === 'string')
    : [];
  const primaryRecipientHash = recipients[0] ? hashEmailForLog(recipients[0]) : undefined;
  const eventTimestamp = verifiedEvent.created_at || new Date().toISOString();

  const dbEvent = await recordWebhookEventInSupabase({
    svixId,
    eventType,
    mappedStatus,
    resendMessageId: emailId || undefined,
    recipientHash: primaryRecipientHash,
    eventTimestamp,
  });

  if (dbEvent.duplicate) {
    sendJson(res, 200, {
      ok: true,
      duplicate: true,
      eventType,
      mappedStatus,
    });
    return;
  }

  if (emailId) {
    await updateEmailMessageStatusInSupabase({
      resendMessageId: emailId,
      status: mappedStatus,
      eventTimestamp,
    });
  }

  // Protect sender reputation: automatically suppress hard-bounced, complained, or suppressed recipients
  if (
    mappedStatus === 'bounced' ||
    mappedStatus === 'complained' ||
    mappedStatus === 'suppressed'
  ) {
    await Promise.all(
      recipients.map((recipient) =>
        recordSuppressedRecipient({
          email: recipient,
          reason: mappedStatus,
          sourceEventId: svixId,
          resendMessageId: emailId || undefined,
        })
      )
    );
  }

  console.info(
    JSON.stringify({
      event: 'resend_webhook_processed',
      svixId,
      eventType,
      mappedStatus,
      resendMessageId: emailId || undefined,
      recipientHash: primaryRecipientHash,
      suppressedCount:
        mappedStatus === 'bounced' || mappedStatus === 'complained' || mappedStatus === 'suppressed'
          ? recipients.length
          : 0,
    })
  );

  sendJson(res, 200, {
    ok: true,
    duplicate: false,
    eventType,
    mappedStatus,
    resendMessageId: emailId || undefined,
  });
}
