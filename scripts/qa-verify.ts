import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { EventEmitter } from 'node:events';
import { validateEnquiryPayload } from '../src/lib/enquirySchema.ts';
import {
  buildCustomerAcknowledgementEmail,
  buildInternalNotificationEmail,
  escapeHtml,
} from '../api/_lib/enquiryEmail.ts';
import enquiriesHandler, {
  isSafeExternalHttpsUrl,
  resetServerStoresForTest,
  type EnquiryApiResponse,
  type VercelLikeRequest,
  type VercelLikeResponse,
} from '../api/enquiries.ts';
import resendWebhookHandler, {
  resetWebhookStoreForTest,
} from '../api/webhooks/resend.ts';
import healthHandler from '../api/health.ts';

interface MockResponseResult {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
}

function createMockReq(options: {
  method?: string;
  headers?: Record<string, string>;
  body?: unknown;
  remoteAddress?: string;
}): VercelLikeRequest {
  const emitter = new EventEmitter() as VercelLikeRequest;
  emitter.method = options.method ?? 'POST';
  emitter.headers = Object.fromEntries(
    Object.entries(options.headers ?? {}).map(([k, v]) => [k.toLowerCase(), v])
  );
  emitter.body = options.body;
  (emitter as unknown as { socket: { remoteAddress: string } }).socket = {
    remoteAddress: options.remoteAddress ?? '203.0.113.10',
  };
  return emitter;
}

function createMockRes(): { res: VercelLikeResponse; read: () => MockResponseResult } {
  let statusCode = 200;
  const headers: Record<string, string> = {};
  let body: unknown = null;

  const res = {
    setHeader(key: string, value: string | string[]) {
      headers[key.toLowerCase()] = Array.isArray(value) ? value.join(', ') : String(value);
      return this;
    },
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(payload: unknown) {
      body = payload;
    },
    end(raw?: string) {
      if (raw) {
        try {
          body = JSON.parse(raw);
        } catch {
          body = raw;
        }
      }
    },
  } as unknown as VercelLikeResponse;

  return {
    res,
    read: () => ({ statusCode, headers, body }),
  };
}

function signSvixWebhook(secret: string, id: string, timestamp: string, rawBody: string): string {
  const secretBytes = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const signature = crypto
    .createHmac('sha256', secretBytes)
    .update(`${id}.${timestamp}.${rawBody}`)
    .digest('base64');
  return `v1,${signature}`;
}

function walkFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

async function runTests() {
  let passed = 0;
  const test = async (name: string, fn: () => void | Promise<void>) => {
    await fn();
    passed += 1;
    console.log(`PASS  ${name}`);
  };

  // 1. Validation Schema Tests
  await test('Schema accepts valid RFQ payload', () => {
    const res = validateEnquiryPayload({
      name: 'Aarav Mehta',
      company: 'Verbena Kitchen',
      email: 'AARAV@VERBENA.IN',
      phone: '+91 98765 43210',
      enquiryType: 'Request for quotation (RFQ)',
      productFormat: 'Round Bowl — 750 ML (With lid)',
      estimatedQuantity: '5,000 units / month',
      deliveryCity: 'Bengaluru, KA',
      message: 'Looking for current spec sheet and pricing for 750 ML bowls.',
    });
    assert.equal(res.ok, true);
    assert.equal(res.data?.workflowKind, 'rfq');
    assert.equal(res.data?.email, 'aarav@verbena.in');
  });

  await test('Schema enforces estimatedQuantity on Order Request workflow', () => {
    const missingQty = validateEnquiryPayload({
      name: 'Priya Nair',
      company: 'Saffron Cloud Kitchen',
      email: 'priya@saffron.example',
      enquiryType: 'Order request (subject to confirmation)',
      productFormat: 'Rectangular Container — 500 ML (With lid)',
      estimatedQuantity: '',
      message: 'Please review stock availability for an initial order.',
    });
    assert.equal(missingQty.ok, false);
    assert.ok(missingQty.errors.estimatedQuantity);

    const withQty = validateEnquiryPayload({
      name: 'Priya Nair',
      company: 'Saffron Cloud Kitchen',
      email: 'priya@saffron.example',
      enquiryType: 'Order request (subject to confirmation)',
      productFormat: 'Rectangular Container — 500 ML (With lid)',
      estimatedQuantity: '3,000 units',
      message: 'Please review stock availability for an initial order.',
    });
    assert.equal(withQty.ok, true);
    assert.equal(withQty.data?.workflowKind, 'order_request');
  });

  await test('Schema detects honeypot and rejects malformed inputs', () => {
    const bot = validateEnquiryPayload({ website: 'https://spam.example' });
    assert.equal(bot.isHoneypot, true);

    const bad = validateEnquiryPayload({
      name: 'A',
      company: '',
      email: 'not-an-email',
      phone: 'abc!!!',
      enquiryType: 'Unknown Type',
      productFormat: 'Invalid SKU',
      message: 'short',
    });
    assert.equal(bad.ok, false);
    assert.ok(bad.errors.name);
    assert.ok(bad.errors.company);
    assert.ok(bad.errors.email);
    assert.ok(bad.errors.phone);
    assert.ok(bad.errors.enquiryType);
    assert.ok(bad.errors.productFormat);
    assert.ok(bad.errors.message);
  });

  // 2. Email Escaping, Subject Quality & Honest Language Tests
  await test('Email templates escape HTML/XSS, keep order requests non-binding, and include polite Spam/Updates note', () => {
    assert.equal(
      escapeHtml('<script>alert("x")</script>'),
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
    );

    const validated = validateEnquiryPayload({
      name: 'Rohan <script>alert(1)</script>',
      company: 'Test & Co',
      email: 'rohan@example.com',
      enquiryType: 'Order request (subject to confirmation)',
      productFormat: 'All four formats',
      estimatedQuantity: '1,000 units',
      message: 'Need <b>urgent</b> confirmation & pricing.',
    });
    assert.ok(validated.data);

    const internal = buildInternalNotificationEmail(
      validated.data,
      'BP-20261206-TEST01',
      '2026-12-06T10:00:00.000Z',
      true
    );
    assert.equal(internal.html.includes('<script>'), false);
    assert.equal(internal.html.includes('&lt;script&gt;'), true);

    const customer = buildCustomerAcknowledgementEmail(validated.data, 'BP-20261206-TEST01', {
      replyToEmail: 'biopaatraproducts@gmail.com',
      siteUrl: null,
    });
    assert.equal(customer.subject, 'BioPaatra order request received — BP-20261206-TEST01');
    assert.equal(customer.html.includes('<script>'), false);
    assert.ok(customer.text.toLowerCase().includes('not a confirmed commercial order'));
    assert.ok(customer.text.includes('Spam or Updates folder'));
    assert.equal(customer.text.toLowerCase().includes('guaranteed primary'), false);
  });

  // 3. Outbound URL Safety Checks
  await test('Outbound HTTPS guard allows public HTTPS and blocks private/loopback hosts', () => {
    assert.equal(isSafeExternalHttpsUrl('https://xyz.supabase.co'), true);
    assert.equal(isSafeExternalHttpsUrl('https://hooks.example.com/biopaatra'), true);
    assert.equal(isSafeExternalHttpsUrl('http://hooks.example.com/biopaatra'), false);
    assert.equal(isSafeExternalHttpsUrl('https://localhost:3000/hook'), false);
    assert.equal(isSafeExternalHttpsUrl('https://127.0.0.1/hook'), false);
    assert.equal(isSafeExternalHttpsUrl('https://169.254.169.254/latest/meta-data'), false);
    assert.equal(isSafeExternalHttpsUrl('https://10.0.0.5/internal'), false);
    assert.equal(isSafeExternalHttpsUrl('https://192.168.1.1/admin'), false);
    assert.equal(isSafeExternalHttpsUrl('https://user:pass@example.com/hook'), false);
  });

  // 4. API Handler & Resend SDK + Webhook End-to-End Tests
  const savedEnv = { ...process.env };
  const originalFetch = globalThis.fetch;

  const clearBackendEnv = () => {
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.ENQUIRY_STORAGE_WEBHOOK_URL;
    delete process.env.ENQUIRY_STORAGE_WEBHOOK_SECRET;
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_WEBHOOK_SECRET;
    delete process.env.EMAIL_FROM_ADDRESS;
    delete process.env.EMAIL_FROM_ENQUIRIES;
    delete process.env.EMAIL_FROM_NOTIFICATIONS;
    delete process.env.EMAIL_REPLY_TO_SALES;
    delete process.env.EMAIL_PREVIEW_TEST_RECIPIENT;
    delete process.env.BIOPAATRA_SALES_EMAIL;
    delete process.env.TURNSTILE_SECRET_KEY;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.ENQUIRY_RATE_LIMIT_MAX;
    delete process.env.ENQUIRY_RATE_LIMIT_WINDOW_SEC;
    delete process.env.VERCEL_ENV;
    delete process.env.SITE_URL;
    delete process.env.VITE_SITE_URL;
  };

  const validBody = {
    name: 'Meera Kapoor',
    company: 'Olive & Grain Café',
    email: 'meera@olivegrain.example',
    phone: '+91 98111 22334',
    enquiryType: 'Request for quotation (RFQ)',
    productFormat: 'Round Bowl — 500 ML (With lid)',
    estimatedQuantity: '4,000 units',
    deliveryCity: 'Mumbai, MH',
    message: 'Requesting quotation and sample kit for our new takeaway lunch menu.',
  };

  try {
    await test('POST-only, Content-Type, payload size, and validation error status codes', async () => {
      resetServerStoresForTest();
      clearBackendEnv();

      const getRes = createMockRes();
      await enquiriesHandler(createMockReq({ method: 'GET' }), getRes.res);
      assert.equal(getRes.read().statusCode, 405);
      assert.equal(getRes.read().headers['allow'], 'POST');

      const ctRes = createMockRes();
      await enquiriesHandler(
        createMockReq({ method: 'POST', headers: { 'content-type': 'text/plain' }, body: '{}' }),
        ctRes.res
      );
      assert.equal(ctRes.read().statusCode, 415);

      const bigRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: { ...validBody, message: 'x'.repeat(20000) },
        }),
        bigRes.res
      );
      assert.equal(bigRes.read().statusCode, 413);

      const badRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: { name: 'X' },
        }),
        badRes.res
      );
      assert.equal(badRes.read().statusCode, 400);
      assert.equal((badRes.read().body as EnquiryApiResponse).code, 'VALIDATION_ERROR');
    });

    await test('Unconfigured backend honestly returns 503 BACKEND_NOT_CONFIGURED (never fakes success)', async () => {
      resetServerStoresForTest();
      clearBackendEnv();
      const mockRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: validBody,
        }),
        mockRes.res
      );
      const result = mockRes.read();
      assert.equal(result.statusCode, 503);
      const body = result.body as EnquiryApiResponse;
      assert.equal(body.ok, false);
      assert.equal(body.code, 'BACKEND_NOT_CONFIGURED');
      assert.equal(body.internalEmailStatus, 'not_configured');
      assert.equal(body.customerAckStatus, 'not_configured');
      assert.equal(result.headers['cache-control'], 'no-store, max-age=0');
    });

    await test('Official Resend SDK + Supabase records enquiry, captures message IDs, reports accepted_by_provider, and deduplicates replay', async () => {
      resetServerStoresForTest();
      clearBackendEnv();
      process.env.SUPABASE_URL = 'https://biopaatra-test.supabase.co';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-role-placeholder';
      process.env.RESEND_API_KEY = 're_test_placeholder';
      process.env.EMAIL_FROM_ENQUIRIES = 'BioPaatra Enquiries <enquiries@notify.example.com>';
      process.env.EMAIL_FROM_NOTIFICATIONS =
        'BioPaatra Notifications <notifications@notify.example.com>';
      process.env.BIOPAATRA_SALES_EMAIL = 'biopaatraproducts@gmail.com';

      let resendCounter = 0;
      const resendRequests: { headers: Record<string, string>; body: Record<string, unknown> }[] =
        [];

      globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input.toString();
        if (url.includes('biopaatra_email_suppressions')) {
          return new Response(JSON.stringify([]), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        if (url.includes('api.resend.com/emails')) {
          resendCounter += 1;
          const rawHeaders: Record<string, string> = {};
          const hdrs = new Headers(init?.headers);
          hdrs.forEach((v, k) => {
            rawHeaders[k.toLowerCase()] = v;
          });
          const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
          resendRequests.push({ headers: rawHeaders, body });
          return new Response(JSON.stringify({ id: `em_test_${resendCounter}` }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        return new Response('', { status: 201 });
      }) as typeof fetch;

      const idemKey = 'bp_test_idempotency_key_12345';
      const firstRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json', 'idempotency-key': idemKey },
          body: validBody,
        }),
        firstRes.res
      );

      const first = firstRes.read();
      assert.equal(first.statusCode, 201);
      const firstBody = first.body as EnquiryApiResponse;
      assert.equal(firstBody.ok, true);
      assert.match(firstBody.referenceId ?? '', /^BP-\d{8}-[A-F0-9]{6}$/);
      assert.equal(firstBody.persisted, true);
      assert.equal(firstBody.internalEmailStatus, 'accepted_by_provider');
      assert.equal(firstBody.customerAckStatus, 'accepted_by_provider');
      assert.ok(firstBody.internalMessageId?.startsWith('em_test_'));
      assert.ok(firstBody.customerMessageId?.startsWith('em_test_'));
      assert.equal(resendRequests.length, 2);

      const internalReq = resendRequests.find(
        (r) => Array.isArray(r.body.to) && r.body.to[0] === 'biopaatraproducts@gmail.com'
      );
      const customerReq = resendRequests.find(
        (r) => Array.isArray(r.body.to) && r.body.to[0] === 'meera@olivegrain.example'
      );
      assert.ok(internalReq);
      assert.ok(customerReq);
      assert.equal(
        internalReq.body.from,
        'BioPaatra Notifications <notifications@notify.example.com>'
      );
      assert.equal(internalReq.body.reply_to, 'meera@olivegrain.example');
      assert.equal(customerReq.body.from, 'BioPaatra Enquiries <enquiries@notify.example.com>');
      assert.equal(customerReq.body.reply_to, 'biopaatraproducts@gmail.com');
      assert.ok(internalReq.headers['idempotency-key']);
      assert.ok(customerReq.headers['idempotency-key']);

      // Replay with same Idempotency-Key deduplicates with zero extra Resend calls
      const replayRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json', 'idempotency-key': idemKey },
          body: validBody,
        }),
        replayRes.res
      );
      const replayBody = replayRes.read().body as EnquiryApiResponse;
      assert.equal(replayBody.referenceId, firstBody.referenceId);
      assert.equal(replayBody.deduplicated, true);
      assert.equal(resendRequests.length, 2);
    });

    await test('Preview environment safety guard blocks external customer mail when unset and reroutes when test recipient is set', async () => {
      resetServerStoresForTest();
      clearBackendEnv();
      process.env.VERCEL_ENV = 'preview';
      process.env.RESEND_API_KEY = 're_test_placeholder';
      process.env.EMAIL_FROM_ADDRESS = 'BioPaatra Enquiries <enquiries@notify.example.com>';

      const blockedRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: validBody,
        }),
        blockedRes.res
      );
      assert.equal(blockedRes.read().statusCode, 503);
      assert.equal((blockedRes.read().body as EnquiryApiResponse).code, 'PREVIEW_EMAIL_BLOCKED');

      // With EMAIL_PREVIEW_TEST_RECIPIENT configured, reroute safely with [PREVIEW] subject
      process.env.EMAIL_PREVIEW_TEST_RECIPIENT = 'qa-inbox@example.com';
      const sentTargets: { to: unknown; subject: unknown }[] = [];
      globalThis.fetch = (async (_input: string | URL | Request, init?: RequestInit) => {
        const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
        sentTargets.push({ to: body.to, subject: body.subject });
        return new Response(JSON.stringify({ id: 'em_preview_1' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }) as typeof fetch;

      const reroutedRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: validBody,
        }),
        reroutedRes.res
      );
      assert.equal(reroutedRes.read().statusCode, 201);
      assert.equal(sentTargets.length, 2);
      for (const sent of sentTargets) {
        assert.deepEqual(sent.to, ['qa-inbox@example.com']);
        assert.ok(String(sent.subject).startsWith('[PREVIEW] '));
      }
    });

    await test('Resend webhook verifies Svix HMAC signature, rejects tampered payloads, deduplicates svix-id, and suppresses bounced/complained recipients', async () => {
      resetServerStoresForTest();
      resetWebhookStoreForTest();
      clearBackendEnv();

      const webhookSecret = `whsec_${Buffer.from('biopaatra-test-webhook-secret-32').toString('base64')}`;

      // 1. Missing secret rejects unsigned requests
      const noSecretRes = createMockRes();
      await resendWebhookHandler(
        createMockReq({ method: 'POST', body: '{}' }),
        noSecretRes.res
      );
      assert.equal(noSecretRes.read().statusCode, 503);

      process.env.RESEND_WEBHOOK_SECRET = webhookSecret;

      // 2. Tampered signature rejected with 400
      const deliveredPayload = JSON.stringify({
        type: 'email.delivered',
        created_at: '2026-12-06T12:00:00.000Z',
        data: { email_id: 'em_deliv_1', to: ['customer@example.com'] },
      });
      const ts = String(Math.floor(Date.now() / 1000));
      const badSigRes = createMockRes();
      await resendWebhookHandler(
        createMockReq({
          method: 'POST',
          headers: {
            'svix-id': 'msg_bad_sig',
            'svix-timestamp': ts,
            'svix-signature': 'v1,invalidSignatureBase64==',
          },
          body: deliveredPayload,
        }),
        badSigRes.res
      );
      assert.equal(badSigRes.read().statusCode, 400);

      // 3. Valid signed email.delivered accepted and deduplicated on replay
      const validSig = signSvixWebhook(webhookSecret, 'msg_deliv_001', ts, deliveredPayload);
      const okDelivRes = createMockRes();
      await resendWebhookHandler(
        createMockReq({
          method: 'POST',
          headers: {
            'svix-id': 'msg_deliv_001',
            'svix-timestamp': ts,
            'svix-signature': validSig,
          },
          body: deliveredPayload,
        }),
        okDelivRes.res
      );
      assert.equal(okDelivRes.read().statusCode, 200);
      assert.equal((okDelivRes.read().body as { mappedStatus: string }).mappedStatus, 'delivered');

      const dupRes = createMockRes();
      await resendWebhookHandler(
        createMockReq({
          method: 'POST',
          headers: {
            'svix-id': 'msg_deliv_001',
            'svix-timestamp': ts,
            'svix-signature': validSig,
          },
          body: deliveredPayload,
        }),
        dupRes.res
      );
      assert.equal(dupRes.read().statusCode, 200);
      assert.equal((dupRes.read().body as { duplicate: boolean }).duplicate, true);

      // 4. Signed email.bounced webhook suppresses recipient automatically
      const bouncedPayload = JSON.stringify({
        type: 'email.bounced',
        created_at: '2026-12-06T12:05:00.000Z',
        data: { email_id: 'em_bounce_1', to: ['bounced-user@example.com'] },
      });
      const bounceSig = signSvixWebhook(webhookSecret, 'msg_bounce_001', ts, bouncedPayload);
      const bounceRes = createMockRes();
      await resendWebhookHandler(
        createMockReq({
          method: 'POST',
          headers: {
            'svix-id': 'msg_bounce_001',
            'svix-timestamp': ts,
            'svix-signature': bounceSig,
          },
          body: bouncedPayload,
        }),
        bounceRes.res
      );
      assert.equal(bounceRes.read().statusCode, 200);
      assert.equal((bounceRes.read().body as { mappedStatus: string }).mappedStatus, 'bounced');

      // 5. Subsequent enquiry from that bounced email skips customer ack (suppressed) while still notifying internal team
      process.env.RESEND_API_KEY = 're_test_placeholder';
      process.env.EMAIL_FROM_ADDRESS = 'BioPaatra Enquiries <enquiries@notify.example.com>';
      const resendRecipients: string[] = [];
      globalThis.fetch = (async (_input: string | URL | Request, init?: RequestInit) => {
        const body = init?.body ? (JSON.parse(String(init.body)) as { to?: string[] }) : {};
        if (Array.isArray(body.to) && body.to[0]) resendRecipients.push(body.to[0]);
        return new Response(JSON.stringify({ id: 'em_after_bounce' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }) as typeof fetch;

      const supEnquiryRes = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: { ...validBody, email: 'bounced-user@example.com' },
        }),
        supEnquiryRes.res
      );
      const supOut = supEnquiryRes.read();
      assert.equal(supOut.statusCode, 201);
      const supBody = supOut.body as EnquiryApiResponse;
      assert.equal(supBody.internalEmailStatus, 'accepted_by_provider');
      assert.equal(supBody.customerAckStatus, 'suppressed');
      assert.deepEqual(resendRecipients, ['biopaatraproducts@gmail.com']);
    });

    await test('Storage succeeds + email outage preserves record and reports failed status honestly', async () => {
      resetServerStoresForTest();
      clearBackendEnv();
      process.env.SUPABASE_URL = 'https://biopaatra-test.supabase.co';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-role-placeholder';
      process.env.RESEND_API_KEY = 're_test_placeholder';
      process.env.EMAIL_FROM_ADDRESS = 'BioPaatra Products <enquiries@example.com>';

      globalThis.fetch = (async (input: string | URL | Request) => {
        const url = typeof input === 'string' ? input : input.toString();
        if (url.includes('biopaatra_email_suppressions')) {
          return new Response(JSON.stringify([]), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        if (url.includes('supabase.co')) {
          return new Response('', { status: 201 });
        }
        return new Response(JSON.stringify({ name: 'application_error', message: 'outage' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }) as typeof fetch;

      const resWrap = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: validBody,
        }),
        resWrap.res
      );
      const out = resWrap.read();
      assert.equal(out.statusCode, 201);
      const body = out.body as EnquiryApiResponse;
      assert.equal(body.persisted, true);
      assert.equal(body.internalEmailStatus, 'failed');
      assert.equal(body.customerAckStatus, 'failed');
    });

    await test('Storage failure returns 502 STORAGE_FAILED and never fakes success', async () => {
      resetServerStoresForTest();
      clearBackendEnv();
      process.env.SUPABASE_URL = 'https://biopaatra-test.supabase.co';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-role-placeholder';

      globalThis.fetch = (async () => new Response('DB Error', { status: 500 })) as typeof fetch;

      const resWrap = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: validBody,
        }),
        resWrap.res
      );
      assert.equal(resWrap.read().statusCode, 502);
      assert.equal((resWrap.read().body as EnquiryApiResponse).code, 'STORAGE_FAILED');
    });

    await test('Rate limiter enforces 429 with Retry-After header', async () => {
      resetServerStoresForTest();
      clearBackendEnv();
      process.env.ENQUIRY_RATE_LIMIT_MAX = '2';

      for (let i = 0; i < 2; i += 1) {
        const r = createMockRes();
        await enquiriesHandler(
          createMockReq({
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: validBody,
            remoteAddress: '198.51.100.42',
          }),
          r.res
        );
        assert.equal(r.read().statusCode, 503);
      }

      const blocked = createMockRes();
      await enquiriesHandler(
        createMockReq({
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: validBody,
          remoteAddress: '198.51.100.42',
        }),
        blocked.res
      );
      assert.equal(blocked.read().statusCode, 429);
      assert.ok(blocked.read().headers['retry-after']);
    });

    await test('Health endpoint reports boolean readiness including webhook and canonical domain without exposing secrets', () => {
      clearBackendEnv();
      const healthRes = createMockRes();
      healthHandler(createMockReq({ method: 'GET' }), healthRes.res);
      const out = healthRes.read();
      assert.equal(out.statusCode, 200);
      const body = out.body as {
        ok: boolean;
        readyForLiveSubmissions: boolean;
        capabilities: Record<string, unknown>;
      };
      assert.equal(body.ok, true);
      assert.equal(body.readyForLiveSubmissions, false);
      assert.equal(body.capabilities.persistenceConfigured, false);
      assert.equal(body.capabilities.emailConfigured, false);
      assert.equal(body.capabilities.webhookSecretConfigured, false);
      assert.equal(body.capabilities.canonicalSiteUrlConfigured, false);
    });
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of Object.keys(process.env)) {
      if (!(k in savedEnv)) delete process.env[k];
    }
    Object.assign(process.env, savedEnv);
  }

  // 5. Static Preservation & Security Codebase Checks
  await test('Approved sunset video hero and 4 product SKUs remain preserved intact', () => {
    const hero = fs.readFileSync(path.resolve('src/components/HeroSection.tsx'), 'utf8');
    assert.ok(hero.includes('/assets/aistudio/gemini_generated_video_8d163bea_01f99893.mp4'));
    assert.ok(hero.includes('BioPaatra Products'));
    assert.ok(hero.includes('a greener'));
    assert.ok(hero.includes('tomorrow'));

    const siteData = fs.readFileSync(path.resolve('src/data/siteData.ts'), 'utf8');
    for (const slug of ['round-bowl-500', 'round-bowl-750', 'rectangle-500', 'rectangle-750']) {
      assert.ok(siteData.includes(`slug: '${slug}'`), `Missing SKU slug ${slug}`);
    }
    assert.ok(siteData.includes('+91 97724 44014'));
    assert.ok(siteData.includes('tel:+919772444014'));
    assert.ok(siteData.includes('biopaatraproducts@gmail.com'));
  });

  await test('Static security & link integrity scan across src/ and api/', () => {
    const files = [...walkFiles(path.resolve('src')), ...walkFiles(path.resolve('api'))].filter(
      (f) => /\.(ts|tsx)$/.test(f)
    );
    for (const file of files) {
      const text = fs.readFileSync(file, 'utf8');
      assert.equal(text.includes('href="#"'), false, `Dead href="#" found in ${file}`);
      assert.equal(text.includes('dangerouslySetInnerHTML'), false, `Unsafe HTML sink in ${file}`);
      assert.equal(text.includes('window.alert('), false, `window.alert found in ${file}`);
      assert.equal(text.includes('window.open('), false, `window.open found in ${file}`);
    }
  });

  await test('Vercel deployment config, SEO files, and deliverability runbooks exist and parse cleanly', () => {
    const vercel = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8')) as {
      outputDirectory: string;
      rewrites: { source: string; destination: string }[];
      headers: unknown[];
    };
    assert.equal(vercel.outputDirectory, 'dist');
    assert.ok(vercel.rewrites.some((r) => r.source.includes('!api/')));
    assert.ok(vercel.headers.length >= 3);

    for (const rel of [
      'public/favicon.svg',
      'public/site.webmanifest',
      'public/robots.txt',
      'public/sitemap.xml',
      'DEPLOYMENT-GODADDY-VERCEL.md',
      'EMAIL-DELIVERABILITY-RUNBOOK.md',
      '.env.example',
    ]) {
      assert.equal(fs.existsSync(path.resolve(rel)), true, `Missing required file: ${rel}`);
    }
  });

  console.log(`\nALL ${passed} AUTOMATED QA VERIFICATION CHECKS PASSED.`);
}

runTests().catch((err) => {
  console.error('QA VERIFICATION FAILED:', err);
  process.exit(1);
});
