/**
 * Shared client + server validation schema for BioPaatra Products
 * quotation (RFQ), order-request, and general business enquiry workflows.
 * Pure TypeScript with zero runtime dependencies so it works identically
 * in the browser bundle and inside Vercel Serverless Functions.
 */

export const ALLOWED_ENQUIRY_TYPES = [
  'Request for quotation (RFQ)',
  'Order request (subject to confirmation)',
  'Product specifications & documentation',
  'Bulk / wholesale enquiry',
  'Sample request',
  'Catalogue request',
  'Custom branding availability',
  'General enquiry',
] as const;

export const ALLOWED_PRODUCT_FORMATS = [
  'All four formats',
  'Round Bowl — 500 ML (With lid)',
  'Round Bowl — 750 ML (With lid)',
  'Rectangular Container — 500 ML (With lid)',
  'Rectangular Container — 750 ML (With lid)',
] as const;

export interface RawEnquiryInput {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  enquiryType?: unknown;
  productFormat?: unknown;
  estimatedQuantity?: unknown;
  deliveryCity?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field (must remain empty for legitimate users)
  idempotencyKey?: unknown;
  turnstileToken?: unknown;
}

export interface ValidatedEnquiry {
  name: string;
  company: string;
  email: string;
  phone: string;
  enquiryType: string;
  productFormat: string;
  estimatedQuantity: string;
  deliveryCity: string;
  message: string;
  idempotencyKey: string;
  turnstileToken: string;
  workflowKind: 'rfq' | 'order_request' | 'general_enquiry';
}

export interface EnquiryFieldErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  productFormat?: string;
  estimatedQuantity?: string;
  deliveryCity?: string;
  message?: string;
}

export interface EnquiryValidationResult {
  ok: boolean;
  isHoneypot?: boolean;
  errors: EnquiryFieldErrors;
  data?: ValidatedEnquiry;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{7,20}$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export function normalizePhone(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim();
}

export function classifyWorkflowKind(
  enquiryType: string
): 'rfq' | 'order_request' | 'general_enquiry' {
  const lower = enquiryType.toLowerCase();
  if (lower.includes('quotation') || lower.includes('rfq') || lower.includes('bulk')) {
    return 'rfq';
  }
  if (lower.includes('order request')) {
    return 'order_request';
  }
  return 'general_enquiry';
}

export function validateEnquiryPayload(input: RawEnquiryInput): EnquiryValidationResult {
  const errors: EnquiryFieldErrors = {};

  // Honeypot trap: bots often populate hidden "website" fields
  if (typeof input.website === 'string' && input.website.trim().length > 0) {
    return { ok: true, isHoneypot: true, errors: {} };
  }

  const name = cleanString(input.name, 120);
  const company = cleanString(input.company, 160);
  const email = cleanString(input.email, 254).toLowerCase();
  const phone = normalizePhone(cleanString(input.phone, 24));
  const rawEnquiryType = cleanString(input.enquiryType, 100);
  const rawProductFormat = cleanString(input.productFormat, 120);
  const estimatedQuantity = cleanString(input.estimatedQuantity, 120);
  const deliveryCity = cleanString(input.deliveryCity, 120);
  const message = cleanString(input.message, 3000);
  const idempotencyKey = cleanString(input.idempotencyKey, 128);
  const turnstileToken = cleanString(input.turnstileToken, 2048);

  if (!name || name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!company || company.length < 2) {
    errors.company = 'Please enter your company or kitchen name.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  const matchedType = ALLOWED_ENQUIRY_TYPES.find(
    (t) => t.toLowerCase() === rawEnquiryType.toLowerCase()
  );
  const enquiryType = matchedType ?? '';
  if (!enquiryType) {
    errors.enquiryType = 'Please choose a valid enquiry type.';
  }

  const matchedFormat = ALLOWED_PRODUCT_FORMATS.find(
    (f) => f.toLowerCase() === rawProductFormat.toLowerCase()
  );
  const productFormat = matchedFormat ?? '';
  if (!productFormat) {
    errors.productFormat = 'Please select one of the BioPaatra product formats.';
  }

  const workflowKind = classifyWorkflowKind(enquiryType);

  if (workflowKind === 'order_request' && !estimatedQuantity) {
    errors.estimatedQuantity =
      'Please specify your requested quantity so BioPaatra can review availability.';
  }

  if (!message || message.length < 10) {
    errors.message = 'Please include a short note (at least 10 characters) describing your enquiry.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name,
      company,
      email,
      phone,
      enquiryType,
      productFormat,
      estimatedQuantity,
      deliveryCity,
      message,
      idempotencyKey,
      turnstileToken,
      workflowKind,
    },
  };
}

export function buildPlainEnquirySummary(
  data: Pick<
    ValidatedEnquiry,
    | 'enquiryType'
    | 'productFormat'
    | 'name'
    | 'company'
    | 'email'
    | 'phone'
    | 'estimatedQuantity'
    | 'deliveryCity'
    | 'message'
  >,
  referenceId?: string
): string {
  const lines = [
    ...(referenceId ? [`Reference ID: ${referenceId}`] : []),
    `Enquiry Type: ${data.enquiryType}`,
    `Product Format: ${data.productFormat}`,
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || 'Not provided'}`,
    `Estimated Quantity: ${data.estimatedQuantity || 'To be discussed'}`,
    `Delivery City / Location: ${data.deliveryCity || 'To be confirmed'}`,
    '',
    'Message:',
    data.message,
  ];
  return lines.join('\n');
}
