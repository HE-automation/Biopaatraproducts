import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  validateEnquiryPayload,
  type RawEnquiryInput,
  type ValidatedEnquiry,
} from '../src/lib/enquirySchema.ts';
import {
  buildCustomerAcknowledgementEmail,
  buildInternalNotificationEmail,
} from './_lib/enquiryEmail.ts';
import {
  isResendConfigured,
  isSafeExternalHttpsUrl,
  resetResendClientCachesForTest,
  resolveCustomerReplyTo,
  resolveProductionSiteUrl,
  resolveSalesInbox,
  sendTransactionalEmail,
  type EmailDeliveryStatus,
  type EmailMessageCategory,
} from './_lib/resendClient.ts';

export { isSafeExternalHttpsUrl };

export interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
}

export interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

export interface EnquiryApiResponse {
  ok: boolean;
  code?: string;
  requestId: string;
  referenceId?: string;
  workflowKind?: ValidatedEnquiry['workflowKind'];
  message: string;
  persisted: boolean;
  internalEmailSent: boolean;
  customerAckSent: boolean;
  internalEmailStatus?: EmailDeliveryStatus;
  customerAckStatus?: EmailDeliveryStatus;
  internalMessageId?: string;
  customerMessageId?: string;
  deduplicated?: boolean;
  errors?: Record<string, string | undefined>;
}

const MAX_BODY_BYTES = 16 * 1024;
const DEFAULT_RATE_LIMIT_MAX = 8;
const DEFAULT_RATE_LIMIT_WINDOW_SEC = 600;
const IDEMPOTENCY_TTL_MS = 15 * 60 * 1000;

interface RateBucket {
  timestamps: number[];
}

interface CachedIdempotentResponse {
  expiresAt: number;
  statusCode: number;
  payload: EnquiryApiResponse;
}

const memoryRateStore = new Map<string, RateBucket>();
const memoryIdempotencyStore = new Map<string, CachedIdempotentResponse>();

/**
 * Helper exposed for automated QA testing only.
 */
export function resetServerStoresForTest(): void {
  memoryRateStore.clear();
  memoryIdempotencyStore.clear();
  resetResendClientCachesForTest();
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

function getHeader(req: VercelLikeRequest, name: string): string {
  const raw = req.headers[name.toLowerCase()];
  if (Array.isArray(raw)) return raw[0] ?? '';
  return typeof raw === 'string' ? raw : '';
}

function generateRequestId(): string {
  return `req_${crypto.randomBytes(6).toString('hex')}`;
}

function generateReferenceId(now: Date): string {
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `BP-${yyyy}${mm}${dd}-${token}`;
}

function hashValue(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex').slice(0, 32);
}

function extractClientIpHash(req: VercelLikeRequest): string {
  const forwarded = getHeader(req, 'x-forwarded-for');
  const firstForwarded = forwarded.split(',')[0]?.trim();
  const realIp = getHeader(req, 'x-real-ip').trim();
  const socketIp = req.socket?.remoteAddress ?? '';
  const rawIp = firstForwarded || realIp || socketIp || 'unknown';
  return hashValue(`ip:${rawIp}`);
}

async function readJsonBody(
  req: VercelLikeRequest
): Promise<
  { ok: true; data: RawEnquiryInput } | { ok: false; status: number; code: string; message: string }
> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return {
          ok: false,
          status: 413,
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Request payload is too large.',
        };
      }
      try {
        const parsed = JSON.parse(req.body) as unknown;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { ok: false, status: 400, code: 'INVALID_JSON', message: 'Expected a JSON object.' };
        }
        return { ok: true, data: parsed as RawEnquiryInput };
      } catch {
        return { ok: false, status: 400, code: 'INVALID_JSON', message: 'Malformed JSON body.' };
      }
    }
    if (typeof req.body === 'object' && !Array.isArray(req.body)) {
      const serializedSize = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
      if (serializedSize > MAX_BODY_BYTES) {
        return {
          ok: false,
          status: 413,
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Request payload is too large.',
        };
      }
      return { ok: true, data: req.body as RawEnquiryInput };
    }
    return { ok: false, status: 400, code: 'INVALID_JSON', message: 'Expected a JSON object.' };
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    const finish = (
      result:
        | { ok: true; data: RawEnquiryInput }
        | { ok: false; status: number; code: string; message: string }
    ) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, 'utf8');
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        finish({
          ok: false,
          status: 413,
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Request payload is too large.',
        });
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (settled) return;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        finish({ ok: false, status: 400, code: 'EMPTY_BODY', message: 'Request body cannot be empty.' });
        return;
      }
      try {
        const parsed = JSON.parse(raw) as unknown;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          finish({ ok: false, status: 400, code: 'INVALID_JSON', message: 'Expected a JSON object.' });
          return;
        }
        finish({ ok: true, data: parsed as RawEnquiryInput });
      } catch {
        finish({ ok: false, status: 400, code: 'INVALID_JSON', message: 'Malformed JSON body.' });
      }
    });

    req.on('error', () => {
      finish({ ok: false, status: 400, code: 'BODY_READ_ERROR', message: 'Could not read request body.' });
    });
  });
}

async function checkRateLimit(ipHash: string): Promise<{ allowed: boolean; retryAfterSec?: number }> {
  const maxRequests = Math.max(
    1,
    Number.parseInt(process.env.ENQUIRY_RATE_LIMIT_MAX ?? '', 10) || DEFAULT_RATE_LIMIT_MAX
  );
  const windowSec = Math.max(
    30,
    Number.parseInt(process.env.ENQUIRY_RATE_LIMIT_WINDOW_SEC ?? '', 10) ||
      DEFAULT_RATE_LIMIT_WINDOW_SEC
  );

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken && isSafeExternalHttpsUrl(upstashUrl)) {
    try {
      const key = `biopaatra:rl:${ipHash}`;
      const base = upstashUrl.replace(/\/+$/, '');
      const incrRes = await fetch(`${base}/incr/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${upstashToken}` },
        signal: AbortSignal.timeout(3000),
      });
      if (incrRes.ok) {
        const incrJson = (await incrRes.json()) as { result?: number };
        const count = Number(incrJson.result ?? 1);
        if (count === 1) {
          await fetch(`${base}/expire/${encodeURIComponent(key)}/${windowSec}`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${upstashToken}` },
            signal: AbortSignal.timeout(3000),
          });
        }
        if (count > maxRequests) {
          return { allowed: false, retryAfterSec: windowSec };
        }
        return { allowed: true };
      }
    } catch {
      // Fall back to in-memory limiter if Upstash is temporarily unreachable
    }
  }

  const now = Date.now();
  const windowMs = windowSec * 1000;
  const bucket = memoryRateStore.get(ipHash) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < windowMs);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    memoryRateStore.set(ipHash, bucket);
    return { allowed: false, retryAfterSec };
  }

  bucket.timestamps.push(now);
  memoryRateStore.set(ipHash, bucket);

  if (memoryRateStore.size > 1000) {
    for (const [k, v] of memoryRateStore.entries()) {
      if (v.timestamps.every((ts) => now - ts >= windowMs)) {
        memoryRateStore.delete(k);
      }
    }
  }

  return { allowed: true };
}

async function verifyTurnstileIfConfigured(token: string): Promise<{ ok: boolean }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return { ok: true };
  if (!token) return { ok: false };

  try {
    const body = new URLSearchParams({ secret, response: token });
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return { ok: false };
    const result = (await response.json()) as { success?: boolean };
    return { ok: Boolean(result.success) };
  } catch {
    return { ok: false };
  }
}

async function persistEnquiry(
  data: ValidatedEnquiry,
  referenceId: string,
  submittedAtIso: string,
  idempotencyKeyHash: string | null
): Promise<{ configured: boolean; ok: boolean }> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    if (!isSafeExternalHttpsUrl(supabaseUrl)) {
      return { configured: true, ok: false };
    }
    const base = supabaseUrl.replace(/\/+$/, '');
    const record = {
      reference_id: referenceId,
      idempotency_key: idempotencyKeyHash,
      workflow_kind: data.workflowKind,
      enquiry_type: data.enquiryType,
      product_format: data.productFormat,
      customer_name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || null,
      estimated_quantity: data.estimatedQuantity || null,
      delivery_city: data.deliveryCity || null,
      message: data.message,
      status: 'received',
      created_at: submittedAtIso,
    };

    try {
      const response = await fetch(`${base}/rest/v1/biopaatra_enquiries`, {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=ignore-duplicates,return=minimal',
        },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(6000),
      });
      return { configured: true, ok: response.ok };
    } catch {
      return { configured: true, ok: false };
    }
  }

  const webhookUrl = process.env.ENQUIRY_STORAGE_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    if (!isSafeExternalHttpsUrl(webhookUrl)) {
      return { configured: true, ok: false };
    }
    const payloadString = JSON.stringify({
      referenceId,
      idempotencyKeyHash,
      submittedAt: submittedAtIso,
      workflowKind: data.workflowKind,
      enquiryType: data.enquiryType,
      productFormat: data.productFormat,
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || null,
      estimatedQuantity: data.estimatedQuantity || null,
      deliveryCity: data.deliveryCity || null,
      message: data.message,
    });

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-BioPaatra-Reference-Id': referenceId,
    };
    const webhookSecret = process.env.ENQUIRY_STORAGE_WEBHOOK_SECRET?.trim();
    if (webhookSecret) {
      headers['X-BioPaatra-Signature'] = crypto
        .createHmac('sha256', webhookSecret)
        .update(payloadString)
        .digest('hex');
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers,
        body: payloadString,
        signal: AbortSignal.timeout(6000),
      });
      return { configured: true, ok: response.ok };
    } catch {
      return { configured: true, ok: false };
    }
  }

  return { configured: false, ok: false };
}

function getIdempotencyCached(keyHash: string): CachedIdempotentResponse | undefined {
  const now = Date.now();
  const entry = memoryIdempotencyStore.get(keyHash);
  if (!entry) return undefined;
  if (entry.expiresAt <= now) {
    memoryIdempotencyStore.delete(keyHash);
    return undefined;
  }
  return entry;
}

function setIdempotencyCached(
  keyHash: string,
  statusCode: number,
  payload: EnquiryApiResponse
): void {
  const now = Date.now();
  memoryIdempotencyStore.set(keyHash, {
    expiresAt: now + IDEMPOTENCY_TTL_MS,
    statusCode,
    payload,
  });
  if (memoryIdempotencyStore.size > 500) {
    for (const [k, v] of memoryIdempotencyStore.entries()) {
      if (v.expiresAt <= now) memoryIdempotencyStore.delete(k);
    }
  }
}

function customerCategoryForWorkflow(
  workflowKind: ValidatedEnquiry['workflowKind']
): EmailMessageCategory {
  if (workflowKind === 'rfq') return 'customer_rfq_ack';
  if (workflowKind === 'order_request') return 'customer_order_request_ack';
  return 'customer_enquiry_ack';
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  const requestId = generateRequestId();

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      requestId,
      message: 'Only POST requests are accepted on this endpoint.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  const contentType = getHeader(req, 'content-type').toLowerCase();
  if (!contentType.includes('application/json')) {
    sendJson(res, 415, {
      ok: false,
      code: 'UNSUPPORTED_MEDIA_TYPE',
      requestId,
      message: 'Content-Type must be application/json.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  const ipHash = extractClientIpHash(req);
  const rateCheck = await checkRateLimit(ipHash);
  if (!rateCheck.allowed) {
    if (rateCheck.retryAfterSec) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    }
    sendJson(res, 429, {
      ok: false,
      code: 'RATE_LIMITED',
      requestId,
      message:
        'Too many submissions from this connection. Please wait a few minutes or contact BioPaatra directly by phone or email.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) {
    sendJson(res, parsedBody.status, {
      ok: false,
      code: parsedBody.code,
      requestId,
      message: parsedBody.message,
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  const validation = validateEnquiryPayload(parsedBody.data);

  // Silent no-op for honeypot spam traps
  if (validation.isHoneypot) {
    sendJson(res, 200, {
      ok: true,
      requestId,
      referenceId: generateReferenceId(new Date()),
      message: 'Your submission has been received.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  if (!validation.ok || !validation.data) {
    sendJson(res, 400, {
      ok: false,
      code: 'VALIDATION_ERROR',
      requestId,
      message: 'Please review the highlighted fields and try again.',
      errors: validation.errors as Record<string, string | undefined>,
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  const data = validation.data;

  // Optional Cloudflare Turnstile verification when secret key is configured
  const captchaCheck = await verifyTurnstileIfConfigured(data.turnstileToken);
  if (!captchaCheck.ok) {
    sendJson(res, 403, {
      ok: false,
      code: 'CAPTCHA_FAILED',
      requestId,
      message: 'Bot protection verification failed. Please reload the page and try again.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
    } satisfies EnquiryApiResponse);
    return;
  }

  // Deduplicate repeated clicks/retries using Idempotency-Key
  const rawIdempotencyKey = getHeader(req, 'idempotency-key').trim() || data.idempotencyKey;
  const idempotencyKeyHash =
    rawIdempotencyKey.length >= 8 && rawIdempotencyKey.length <= 128
      ? hashValue(`idem:${rawIdempotencyKey}`)
      : null;

  if (idempotencyKeyHash) {
    const cached = getIdempotencyCached(idempotencyKeyHash);
    if (cached) {
      sendJson(res, cached.statusCode, {
        ...cached.payload,
        requestId,
        deduplicated: true,
      } satisfies EnquiryApiResponse);
      return;
    }
  }

  const hasStorageConfigured = Boolean(
    (process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) ||
      process.env.ENQUIRY_STORAGE_WEBHOOK_URL?.trim()
  );
  const hasEmailConfigured = isResendConfigured();

  // Honest failure: never fabricate success when neither storage nor email is configured
  if (!hasStorageConfigured && !hasEmailConfigured) {
    console.warn(
      JSON.stringify({
        event: 'enquiry_backend_not_configured',
        requestId,
        workflowKind: data.workflowKind,
      })
    );
    sendJson(res, 503, {
      ok: false,
      code: 'BACKEND_NOT_CONFIGURED',
      requestId,
      workflowKind: data.workflowKind,
      message:
        'Automated enquiry delivery is not yet configured for this environment. Please use the pre-filled email draft, copy summary, or direct phone options below.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
      internalEmailStatus: 'not_configured',
      customerAckStatus: 'not_configured',
    } satisfies EnquiryApiResponse);
    return;
  }

  const now = new Date();
  const submittedAtIso = now.toISOString();
  const referenceId = generateReferenceId(now);

  // Step 1: Durable persistence first so email failures never lose a customer record
  const storageResult = await persistEnquiry(data, referenceId, submittedAtIso, idempotencyKeyHash);
  if (storageResult.configured && !storageResult.ok) {
    console.error(
      JSON.stringify({
        event: 'enquiry_storage_failed',
        requestId,
        referenceId,
        workflowKind: data.workflowKind,
      })
    );
    sendJson(res, 502, {
      ok: false,
      code: 'STORAGE_FAILED',
      requestId,
      workflowKind: data.workflowKind,
      message:
        'We could not record your submission right now. Your details are still in the form below—please try again or send them directly by email or phone.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent: false,
      internalEmailStatus: 'failed',
      customerAckStatus: 'failed',
    } satisfies EnquiryApiResponse);
    return;
  }

  // Step 2: Transactional notifications via official Resend SDK (never claiming "delivered" on send)
  let internalEmailStatus: EmailDeliveryStatus = 'not_configured';
  let customerAckStatus: EmailDeliveryStatus = 'not_configured';
  let internalMessageId: string | undefined;
  let customerMessageId: string | undefined;

  if (hasEmailConfigured) {
    const salesRecipient = resolveSalesInbox();
    const customerReplyTo = resolveCustomerReplyTo();
    const productionSiteUrl = resolveProductionSiteUrl();

    const internalEmail = buildInternalNotificationEmail(
      data,
      referenceId,
      submittedAtIso,
      storageResult.ok
    );
    const customerEmail = buildCustomerAcknowledgementEmail(data, referenceId, {
      replyToEmail: customerReplyTo,
      siteUrl: productionSiteUrl,
    });

    const [internalRes, customerRes] = await Promise.all([
      sendTransactionalEmail({
        category: 'internal_notification',
        referenceId,
        to: salesRecipient,
        replyTo: data.email,
        subject: internalEmail.subject,
        html: internalEmail.html,
        text: internalEmail.text,
        checkSuppression: false,
      }),
      sendTransactionalEmail({
        category: customerCategoryForWorkflow(data.workflowKind),
        referenceId,
        to: data.email,
        replyTo: customerReplyTo,
        subject: customerEmail.subject,
        html: customerEmail.html,
        text: customerEmail.text,
        checkSuppression: true,
      }),
    ]);

    internalEmailStatus = internalRes.status;
    customerAckStatus = customerRes.status;
    internalMessageId = internalRes.resendMessageId;
    customerMessageId = customerRes.resendMessageId;
  }

  const internalEmailSent = internalEmailStatus === 'accepted_by_provider';
  const customerAckSent = customerAckStatus === 'accepted_by_provider';

  // If no database/webhook store is configured and internal notification was not accepted, report failure honestly
  if (!storageResult.ok && !internalEmailSent) {
    console.error(
      JSON.stringify({
        event: 'enquiry_delivery_failed',
        requestId,
        referenceId,
        workflowKind: data.workflowKind,
        internalEmailStatus,
        customerAckStatus,
      })
    );
    const isPreviewBlocked = internalEmailStatus === 'preview_blocked';
    sendJson(res, isPreviewBlocked ? 503 : 502, {
      ok: false,
      code: isPreviewBlocked ? 'PREVIEW_EMAIL_BLOCKED' : 'DELIVERY_FAILED',
      requestId,
      workflowKind: data.workflowKind,
      message: isPreviewBlocked
        ? 'Outbound email sending is disabled in Preview deployments without a configured test recipient. Please use direct email or phone below.'
        : 'We could not deliver your enquiry right now. Your message has been preserved below so you can retry or send it directly via email or phone.',
      persisted: false,
      internalEmailSent: false,
      customerAckSent,
      internalEmailStatus,
      customerAckStatus,
      customerMessageId,
    } satisfies EnquiryApiResponse);
    return;
  }

  const statusMessage =
    data.workflowKind === 'order_request'
      ? `Order request received for review under reference ${referenceId}. Please note this is not a confirmed commercial order—BioPaatra Products will confirm stock, pricing, and dispatch schedule directly.`
      : data.workflowKind === 'rfq'
        ? `Quotation request received under reference ${referenceId}. BioPaatra Products will review your requirements and respond directly with confirmed pricing and specifications.`
        : `Enquiry received under reference ${referenceId}. BioPaatra Products will review your note and respond directly.`;

  const responsePayload: EnquiryApiResponse = {
    ok: true,
    requestId,
    referenceId,
    workflowKind: data.workflowKind,
    message: statusMessage,
    persisted: storageResult.ok,
    internalEmailSent,
    customerAckSent,
    internalEmailStatus,
    customerAckStatus,
    internalMessageId,
    customerMessageId,
  };

  if (idempotencyKeyHash) {
    setIdempotencyCached(idempotencyKeyHash, 201, responsePayload);
  }

  // Safe structured telemetry without PII or secrets
  console.info(
    JSON.stringify({
      event: 'enquiry_processed',
      requestId,
      referenceId,
      workflowKind: data.workflowKind,
      persisted: storageResult.ok,
      internalEmailStatus,
      customerAckStatus,
      internalMessageId,
      customerMessageId,
    })
  );

  sendJson(res, 201, responsePayload);
}
