import crypto from 'node:crypto';
import { Resend } from 'resend';

/**
 * Distinct provider/lifecycle delivery statuses.
 * A successful Resend send API call returns `accepted_by_provider` ONLY;
 * `delivered` is set exclusively after a signed Resend `email.delivered` webhook.
 */
export type EmailDeliveryStatus =
  | 'accepted_by_provider'
  | 'sent'
  | 'delivered'
  | 'bounced'
  | 'complained'
  | 'suppressed'
  | 'delivery_delayed'
  | 'failed'
  | 'not_configured'
  | 'preview_blocked';

export type EmailMessageCategory =
  | 'internal_notification'
  | 'customer_rfq_ack'
  | 'customer_order_request_ack'
  | 'customer_enquiry_ack';

export interface EmailSendResult {
  accepted: boolean;
  status: EmailDeliveryStatus;
  resendMessageId?: string;
  reroutedInPreview?: boolean;
  errorCode?: string;
}

export interface SendTransactionalEmailOptions {
  category: EmailMessageCategory;
  referenceId: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
  checkSuppression?: boolean;
  idempotencySuffix?: string;
}

const DEFAULT_SALES_EMAIL = 'biopaatraproducts@gmail.com';
const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let cachedClientKeyHash = '';
let cachedResendClient: Resend | null = null;

// In-memory suppression cache (backed by Supabase when configured)
const memorySuppressedEmails = new Map<string, { reason: string; recordedAt: string }>();

/**
 * Exposed strictly for automated QA tests.
 */
export function resetResendClientCachesForTest(): void {
  cachedClientKeyHash = '';
  cachedResendClient = null;
  memorySuppressedEmails.clear();
}

/**
 * Validates that outbound service/webhook URLs use HTTPS and never target
 * loopback, link-local, or private network addresses.
 */
export function isSafeExternalHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;

    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (!host) return false;
    if (
      host === 'localhost' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.endsWith('.localhost')
    ) {
      return false;
    }

    const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ipv4Match) {
      const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
      if (
        a === 0 ||
        a === 10 ||
        a === 127 ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) ||
        (a === 100 && b >= 64 && b <= 127)
      ) {
        return false;
      }
    }

    if (
      host.includes(':') &&
      (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80'))
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export function hashEmailForLog(email: string): string {
  return crypto
    .createHash('sha256')
    .update(email.trim().toLowerCase())
    .digest('hex')
    .slice(0, 16);
}

/**
 * Returns the verified canonical production URL for email links, or null
 * when running with placeholder or preview URLs so *.vercel.app never leaks into emails.
 */
export function resolveProductionSiteUrl(): string | null {
  const candidate = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim();
  if (!candidate || candidate.includes('YOURDOMAIN')) return null;
  if (!isSafeExternalHttpsUrl(candidate)) return null;
  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase();
    if (host.endsWith('.vercel.app') || host.endsWith('.run.app')) return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

export function resolveSalesInbox(): string {
  const configured = process.env.BIOPAATRA_SALES_EMAIL?.trim();
  return configured && SIMPLE_EMAIL_RE.test(configured) ? configured : DEFAULT_SALES_EMAIL;
}

export function resolveCustomerReplyTo(): string {
  const configured = process.env.EMAIL_REPLY_TO_SALES?.trim();
  if (configured && SIMPLE_EMAIL_RE.test(configured)) return configured;
  return resolveSalesInbox();
}

export function resolveSenderAddress(category: EmailMessageCategory): string {
  if (category === 'internal_notification') {
    return (
      process.env.EMAIL_FROM_NOTIFICATIONS?.trim() ||
      process.env.EMAIL_FROM_ADDRESS?.trim() ||
      ''
    );
  }
  return (
    process.env.EMAIL_FROM_ENQUIRIES?.trim() ||
    process.env.EMAIL_FROM_ADDRESS?.trim() ||
    ''
  );
}

export function isResendConfigured(): boolean {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const hasAnyFrom = Boolean(
    process.env.EMAIL_FROM_ADDRESS?.trim() ||
      process.env.EMAIL_FROM_ENQUIRIES?.trim() ||
      process.env.EMAIL_FROM_NOTIFICATIONS?.trim()
  );
  return Boolean(apiKey && hasAnyFrom);
}

export function getResendClient(apiKey?: string): Resend | null {
  const key = (apiKey ?? process.env.RESEND_API_KEY ?? '').trim();
  if (!key) return null;
  const keyHash = crypto.createHash('sha256').update(key).digest('hex').slice(0, 16);
  if (cachedResendClient && cachedClientKeyHash === keyHash) {
    return cachedResendClient;
  }
  cachedResendClient = new Resend(key);
  cachedClientKeyHash = keyHash;
  return cachedResendClient;
}

function getSupabaseConfig(): { baseUrl: string; serviceKey: string } | null {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key || !isSafeExternalHttpsUrl(url)) return null;
  return { baseUrl: url.replace(/\/+$/, ''), serviceKey: key };
}

/**
 * Checks whether a recipient address has been suppressed due to a previous
 * hard bounce or spam complaint.
 */
export async function isRecipientSuppressed(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if (memorySuppressedEmails.has(normalized)) return true;

  const supabase = getSupabaseConfig();
  if (!supabase) return false;

  try {
    const queryUrl = `${supabase.baseUrl}/rest/v1/biopaatra_email_suppressions?email=eq.${encodeURIComponent(
      normalized
    )}&select=email,reason&limit=1`;
    const response = await fetch(queryUrl, {
      method: 'GET',
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
      },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return false;
    const rows = (await response.json()) as Array<{ email?: string; reason?: string }>;
    if (Array.isArray(rows) && rows.length > 0) {
      memorySuppressedEmails.set(normalized, {
        reason: rows[0]?.reason ?? 'suppressed',
        recordedAt: new Date().toISOString(),
      });
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Permanently suppresses a recipient address after a verified hard bounce or spam complaint.
 */
export async function recordSuppressedRecipient(params: {
  email: string;
  reason: 'bounced' | 'complained' | 'suppressed';
  sourceEventId?: string;
  resendMessageId?: string;
}): Promise<void> {
  const normalized = params.email.trim().toLowerCase();
  if (!normalized || !SIMPLE_EMAIL_RE.test(normalized)) return;

  const nowIso = new Date().toISOString();
  memorySuppressedEmails.set(normalized, {
    reason: params.reason,
    recordedAt: nowIso,
  });

  const supabase = getSupabaseConfig();
  if (!supabase) return;

  try {
    await fetch(`${supabase.baseUrl}/rest/v1/biopaatra_email_suppressions?on_conflict=email`, {
      method: 'POST',
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify({
        email: normalized,
        reason: params.reason,
        source_event_id: params.sourceEventId ?? null,
        resend_message_id: params.resendMessageId ?? null,
        updated_at: nowIso,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-fatal: in-memory suppression still active for warm instances
  }
}

/**
 * Persists a transactional message record in Supabase so async Resend webhooks
 * can update `accepted_by_provider` -> `sent` / `delivered` / `bounced` / `complained`.
 */
export async function recordEmailMessageInSupabase(params: {
  referenceId: string;
  category: EmailMessageCategory;
  recipientEmail: string;
  fromAddress: string;
  replyToAddress: string;
  status: EmailDeliveryStatus;
  resendMessageId?: string;
  errorCode?: string;
}): Promise<void> {
  const supabase = getSupabaseConfig();
  if (!supabase) return;

  try {
    await fetch(`${supabase.baseUrl}/rest/v1/biopaatra_email_messages`, {
      method: 'POST',
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        reference_id: params.referenceId,
        message_category: params.category,
        recipient_email: params.recipientEmail.trim().toLowerCase(),
        from_address: params.fromAddress,
        reply_to_address: params.replyToAddress,
        status: params.status,
        resend_message_id: params.resendMessageId ?? null,
        error_code: params.errorCode ?? null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Never lose an enquiry if optional message-audit table is not yet provisioned
  }
}

export async function updateEmailMessageStatusInSupabase(params: {
  resendMessageId: string;
  status: EmailDeliveryStatus;
  eventTimestamp: string;
}): Promise<void> {
  const supabase = getSupabaseConfig();
  if (!supabase || !params.resendMessageId) return;

  try {
    const patchUrl = `${supabase.baseUrl}/rest/v1/biopaatra_email_messages?resend_message_id=eq.${encodeURIComponent(
      params.resendMessageId
    )}`;
    await fetch(patchUrl, {
      method: 'PATCH',
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        status: params.status,
        last_event_at: params.eventTimestamp,
        updated_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Logged safely at caller
  }
}

export async function recordWebhookEventInSupabase(params: {
  svixId: string;
  eventType: string;
  mappedStatus: EmailDeliveryStatus;
  resendMessageId?: string;
  recipientHash?: string;
  eventTimestamp: string;
}): Promise<{ duplicate: boolean }> {
  const supabase = getSupabaseConfig();
  if (!supabase) return { duplicate: false };

  try {
    const response = await fetch(`${supabase.baseUrl}/rest/v1/biopaatra_email_events`, {
      method: 'POST',
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        svix_id: params.svixId,
        event_type: params.eventType,
        mapped_status: params.mappedStatus,
        resend_message_id: params.resendMessageId ?? null,
        recipient_hash: params.recipientHash ?? null,
        event_timestamp: params.eventTimestamp,
        received_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (response.status === 409) {
      return { duplicate: true };
    }
    return { duplicate: false };
  } catch {
    return { duplicate: false };
  }
}

/**
 * Sends a single transactional email via the official Resend Node.js SDK
 * with idempotency key, preview-environment safety guard, and suppression protection.
 */
export async function sendTransactionalEmail(
  options: SendTransactionalEmailOptions
): Promise<EmailSendResult> {
  const from = resolveSenderAddress(options.category);
  const client = getResendClient();
  if (!client || !from) {
    return { accepted: false, status: 'not_configured', errorCode: 'RESEND_NOT_CONFIGURED' };
  }

  let targetRecipient = options.to.trim().toLowerCase();
  let targetSubject = options.subject;
  let reroutedInPreview = false;

  // Preview safety guard: never send live emails to real customers from Vercel Preview
  if (process.env.VERCEL_ENV === 'preview') {
    const previewTestRecipient = process.env.EMAIL_PREVIEW_TEST_RECIPIENT?.trim().toLowerCase();
    if (!previewTestRecipient || !SIMPLE_EMAIL_RE.test(previewTestRecipient)) {
      return {
        accepted: false,
        status: 'preview_blocked',
        errorCode: 'PREVIEW_EMAIL_BLOCKED',
      };
    }
    targetRecipient = previewTestRecipient;
    targetSubject = `[PREVIEW] ${options.subject}`;
    reroutedInPreview = true;
  }

  // Honour bounce/complaint suppression before sending customer messages
  if (options.checkSuppression && !reroutedInPreview) {
    const suppressed = await isRecipientSuppressed(targetRecipient);
    if (suppressed) {
      await recordEmailMessageInSupabase({
        referenceId: options.referenceId,
        category: options.category,
        recipientEmail: targetRecipient,
        fromAddress: from,
        replyToAddress: options.replyTo,
        status: 'suppressed',
        errorCode: 'RECIPIENT_SUPPRESSED',
      });
      return {
        accepted: false,
        status: 'suppressed',
        errorCode: 'RECIPIENT_SUPPRESSED',
      };
    }
  }

  const idempotencyKey = `${options.category}/${options.referenceId}${
    options.idempotencySuffix ? `/${options.idempotencySuffix}` : ''
  }`.slice(0, 250);

  try {
    const { data, error } = await client.emails.send(
      {
        from,
        to: [targetRecipient],
        replyTo: options.replyTo,
        subject: targetSubject,
        html: options.html,
        text: options.text,
        tags: [
          { name: 'category', value: options.category },
          { name: 'reference_id', value: options.referenceId },
        ],
      },
      { idempotencyKey }
    );

    if (error || !data?.id) {
      const errorCode = error?.name || 'RESEND_API_ERROR';
      await recordEmailMessageInSupabase({
        referenceId: options.referenceId,
        category: options.category,
        recipientEmail: targetRecipient,
        fromAddress: from,
        replyToAddress: options.replyTo,
        status: 'failed',
        errorCode,
      });
      return {
        accepted: false,
        status: 'failed',
        reroutedInPreview,
        errorCode,
      };
    }

    await recordEmailMessageInSupabase({
      referenceId: options.referenceId,
      category: options.category,
      recipientEmail: targetRecipient,
      fromAddress: from,
      replyToAddress: options.replyTo,
      status: 'accepted_by_provider',
      resendMessageId: data.id,
    });

    return {
      accepted: true,
      status: 'accepted_by_provider',
      resendMessageId: data.id,
      reroutedInPreview,
    };
  } catch {
    await recordEmailMessageInSupabase({
      referenceId: options.referenceId,
      category: options.category,
      recipientEmail: targetRecipient,
      fromAddress: from,
      replyToAddress: options.replyTo,
      status: 'failed',
      errorCode: 'RESEND_NETWORK_ERROR',
    });
    return {
      accepted: false,
      status: 'failed',
      reroutedInPreview,
      errorCode: 'RESEND_NETWORK_ERROR',
    };
  }
}
