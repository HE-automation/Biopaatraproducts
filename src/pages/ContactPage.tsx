import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageIntro, SectionLabel } from '../components/EditorialPrimitives';
import { AtelierVesselsSpot, BotanicalCornerSprig } from '../components/BotanicalAtelierArt';
import {
  EASE_EDITORIAL,
  FadeRise,
  MagneticControl,
} from '../components/MotionPrimitives';
import { ENQUIRY_TYPES, PRODUCTS, SITE_BRAND } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  buildPlainEnquirySummary,
  classifyWorkflowKind,
  validateEnquiryPayload,
  type EnquiryFieldErrors,
} from '../lib/enquirySchema';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  enquiryType: string;
  productFormat: string;
  estimatedQuantity: string;
  deliveryCity: string;
  message: string;
  website: string; // Hidden honeypot field
}

interface ServerSuccessState {
  kind: 'verified';
  referenceId: string;
  workflowKind: 'rfq' | 'order_request' | 'general_enquiry';
  message: string;
  persisted: boolean;
  internalEmailSent: boolean;
  customerAckSent: boolean;
  customerAckStatus?: string;
  deduplicated?: boolean;
  plainSummary: string;
  mailtoHref: string;
}

interface FallbackState {
  kind: 'fallback';
  code: string;
  headline: string;
  message: string;
  plainSummary: string;
  mailtoHref: string;
}

type SubmissionState = ServerSuccessState | FallbackState | null;

const PRODUCT_OPTIONS = [
  { value: 'All four formats', label: 'All four formats (500 ML & 750 ML)' },
  ...PRODUCTS.map((p) => ({
    value: `${p.name} (${p.lidIncluded})`,
    label: `${p.name} — ${p.lidIncluded}`,
  })),
];

function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `bp_${crypto.randomUUID()}`;
  }
  return `bp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

function resolveInitialProduct(slugParam: string | null): string {
  if (!slugParam) return 'All four formats';
  const match = PRODUCTS.find((p) => p.slug === slugParam);
  return match ? `${match.name} (${match.lidIncluded})` : 'All four formats';
}

function resolveInitialEnquiryType(typeParam: string | null): string {
  if (!typeParam) return ENQUIRY_TYPES[0];
  const normalized = typeParam.trim().toLowerCase();
  if (normalized === 'rfq' || normalized === 'quote' || normalized === 'quotation') {
    return 'Request for quotation (RFQ)';
  }
  if (normalized === 'order' || normalized === 'order-request') {
    return 'Order request (subject to confirmation)';
  }
  const match = ENQUIRY_TYPES.find((t) => t.toLowerCase() === normalized);
  return match ?? ENQUIRY_TYPES[0];
}

export function ContactPage() {
  usePageMeta(
    'Contact & Enquiry — BioPaatra Products',
    'Request BioPaatra Products specifications, samples, quotations (RFQ), or order availability for 500 ML and 750 ML lidded food containers.'
  );

  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');
  const typeParam = searchParams.get('type');
  const prefersReduced = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    enquiryType: resolveInitialEnquiryType(typeParam),
    productFormat: resolveInitialProduct(productParam),
    estimatedQuantity: '',
    deliveryCity: '',
    message: '',
    website: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => createIdempotencyKey());
  const [submissionState, setSubmissionState] = useState<SubmissionState>(null);
  const [copied, setCopied] = useState(false);

  const workflowKind = useMemo(
    () => classifyWorkflowKind(form.enquiryType),
    [form.enquiryType]
  );

  useEffect(() => {
    if (productParam || typeParam) {
      setForm((prev) => ({
        ...prev,
        productFormat: productParam ? resolveInitialProduct(productParam) : prev.productFormat,
        enquiryType: typeParam ? resolveInitialEnquiryType(typeParam) : prev.enquiryType,
      }));
    }
  }, [productParam, typeParam]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Generate a fresh idempotency key whenever the customer edits their submission
    setIdempotencyKey(createIdempotencyKey());
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const buildMailtoBundle = (state: FormState, referenceId?: string) => {
    const plainSummary = buildPlainEnquirySummary(
      {
        enquiryType: state.enquiryType,
        productFormat: state.productFormat,
        name: state.name.trim(),
        company: state.company.trim(),
        email: state.email.trim(),
        phone: state.phone.trim(),
        estimatedQuantity: state.estimatedQuantity.trim(),
        deliveryCity: state.deliveryCity.trim(),
        message: state.message.trim(),
      },
      referenceId
    );
    const subject = `[BioPaatra Enquiry] ${state.enquiryType} — ${state.company.trim()}`;
    const mailtoHref = `mailto:${SITE_BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(plainSummary)}`;
    return { plainSummary, mailtoHref };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateEnquiryPayload({
      ...form,
      idempotencyKey,
    });

    if (!validation.ok && !validation.isHoneypot) {
      setErrors(validation.errors);
      setSubmissionState(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setCopied(false);

    const { plainSummary, mailtoHref } = buildMailtoBundle(form);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          enquiryType: form.enquiryType,
          productFormat: form.productFormat,
          estimatedQuantity: form.estimatedQuantity,
          deliveryCity: form.deliveryCity,
          message: form.message,
          website: form.website,
          idempotencyKey,
        }),
      });

      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        // Happens in local Vite-only preview where Vercel Serverless Functions are not mounted
        setSubmissionState({
          kind: 'fallback',
          code: 'SERVER_ENDPOINT_UNAVAILABLE',
          headline: 'Direct submission service is not active in this preview',
          message:
            'Your entered details have been kept below. You can send them immediately through your email client, copy the structured summary, or call BioPaatra Products directly.',
          plainSummary,
          mailtoHref,
        });
        return;
      }

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        referenceId?: string;
        workflowKind?: 'rfq' | 'order_request' | 'general_enquiry';
        message?: string;
        persisted?: boolean;
        internalEmailSent?: boolean;
        customerAckSent?: boolean;
        customerAckStatus?: string;
        deduplicated?: boolean;
        errors?: EnquiryFieldErrors;
      };

      if (response.ok && payload.ok && payload.referenceId) {
        const verifiedBundle = buildMailtoBundle(form, payload.referenceId);
        setSubmissionState({
          kind: 'verified',
          referenceId: payload.referenceId,
          workflowKind: payload.workflowKind ?? workflowKind,
          message:
            payload.message ??
            `Your request has been received under reference ${payload.referenceId}.`,
          persisted: Boolean(payload.persisted),
          internalEmailSent: Boolean(payload.internalEmailSent),
          customerAckSent: Boolean(payload.customerAckSent),
          customerAckStatus: payload.customerAckStatus,
          deduplicated: Boolean(payload.deduplicated),
          plainSummary: verifiedBundle.plainSummary,
          mailtoHref: verifiedBundle.mailtoHref,
        });
        return;
      }

      if (response.status === 400 && payload.errors) {
        setErrors(payload.errors);
        setSubmissionState(null);
        return;
      }

      const fallbackHeadline =
        response.status === 429
          ? 'Submission limit reached temporarily'
          : response.status === 503
            ? 'Automated delivery is awaiting live configuration'
            : 'Could not complete online submission right now';

      setSubmissionState({
        kind: 'fallback',
        code: payload.code ?? `HTTP_${response.status}`,
        headline: fallbackHeadline,
        message:
          payload.message ??
          'Your entered enquiry has been preserved below so nothing is lost. Please use your email app, copy the summary, or call us directly.',
        plainSummary,
        mailtoHref,
      });
    } catch {
      setSubmissionState({
        kind: 'fallback',
        code: 'NETWORK_ERROR',
        headline: 'Unable to reach the submission server',
        message:
          'We could not connect to the BioPaatra submission service right now. Your details are preserved below—please retry or send via email or phone.',
        plainSummary,
        mailtoHref,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submissionState) return;
    try {
      await navigator.clipboard.writeText(submissionState.plainSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleResetForNewEnquiry = () => {
    setForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      enquiryType: resolveInitialEnquiryType(typeParam),
      productFormat: resolveInitialProduct(productParam),
      estimatedQuantity: '',
      deliveryCity: '',
      message: '',
      website: '',
    });
    setErrors({});
    setSubmissionState(null);
    setCopied(false);
    setIdempotencyKey(createIdempotencyKey());
  };

  const fieldClasses = (fieldKey: keyof EnquiryFieldErrors | string, hasError?: boolean) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-[#20231D] placeholder:text-[#20231D]/40 transition-all duration-200 ${
      hasError
        ? 'border-red-700 bg-red-50/40'
        : focusedField === fieldKey
          ? 'border-[#294B37] bg-[#FFFFFF] shadow-[0_0_0_3px_rgba(41,75,55,0.1)]'
          : 'border-[#20231D]/15 bg-[#F4F1E8]/60 hover:border-[#20231D]/28'
    }`;

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      <PageIntro
        label="Contact & Enquiry"
        title="Request specifications,"
        italicEmphasis="samples, or a quote."
        description="Submit a quotation request (RFQ), order availability enquiry, or specification request directly to BioPaatra Products. Include your target formats and delivery city so our team can confirm current availability accurately."
      />

      <section className="relative overflow-hidden py-16 md:py-24 bg-[#F4F1E8]">
        <BotanicalCornerSprig
          variant="seed"
          className="hidden lg:block absolute -right-10 -top-6 h-52 w-52 opacity-[0.14]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info Column */}
            <FadeRise className="lg:col-span-4 space-y-8">
              <div className="space-y-4">
                <SectionLabel>Enquiry Details</SectionLabel>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#20231D]">
                  What we can confirm for you
                </h2>
                <ul className="space-y-3 text-sm leading-relaxed text-[#20231D]/76">
                  {[
                    'Current unit dimensions, weights, and material specification sheets',
                    'Sample availability for menu and kitchen trials',
                    'Case pack counts, MOQ, pricing, and delivery timelines',
                    'Order availability review and custom branding enquiries',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#294B37] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#20231D]/12 bg-[#E9E7DC] p-6 space-y-4">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-semibold text-[#20231D]">
                    Direct contact
                  </h3>
                  <div className="space-y-2.5 text-sm">
                    <div className="space-y-0.5">
                      <a
                        href={SITE_BRAND.phoneHref}
                        className="flex items-center gap-2.5 text-[#20231D] hover:text-[#294B37] transition-colors tabular-nums"
                      >
                        <Phone className="h-4 w-4 text-[#294B37] shrink-0" />
                        <span>{SITE_BRAND.phoneDisplay}</span>
                      </a>
                      <p className="pl-6.5 text-xs text-[#20231D]/62">
                        Calls: {SITE_BRAND.phoneHours}
                      </p>
                    </div>
                    <a
                      href={`mailto:${SITE_BRAND.email}`}
                      className="flex items-center gap-2.5 text-[#20231D] hover:text-[#294B37] transition-colors break-all"
                    >
                      <Mail className="h-4 w-4 text-[#294B37] shrink-0" />
                      <span>{SITE_BRAND.email}</span>
                    </a>
                  </div>
                </div>
                <p className="pt-3 border-t border-[#20231D]/10 text-xs leading-relaxed text-[#20231D]/70">
                  Prefer direct correspondence? Call{' '}
                  <span className="font-medium text-[#20231D] tabular-nums">
                    {SITE_BRAND.phoneDisplay}
                  </span>{' '}
                  ({SITE_BRAND.phoneHours}) or write directly to{' '}
                  <span className="font-medium text-[#20231D]">{SITE_BRAND.email}</span>.
                </p>
              </div>

              <div className="hidden lg:block pt-2">
                <AtelierVesselsSpot className="opacity-90" />
              </div>
            </FadeRise>

            {/* Right Form Column */}
            <FadeRise delay={0.08} className="lg:col-span-8">
              <div className="rounded-3xl border border-[#20231D]/12 bg-[#FAF8F3] p-6 sm:p-10 shadow-[0_20px_50px_-34px_rgba(32,35,29,0.22)]">
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Honeypot field — hidden from humans, catches automated form bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#20231D]/10">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5B6B55]">
                        01 · Contact details
                      </span>
                      <span className="text-[11px] text-[#20231D]/50">Required fields marked *</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-name"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Full name <span className="text-[#294B37]">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          maxLength={120}
                          value={form.name}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          placeholder="Your name"
                          className={fieldClasses('name', Boolean(errors.name))}
                        />
                        <AnimatePresence initial={false}>
                          {errors.name && (
                            <motion.p
                              initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center gap-1.5 text-xs text-red-800"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.name}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Company */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-company"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Company / business <span className="text-[#294B37]">*</span>
                        </label>
                        <input
                          id="enquiry-company"
                          name="company"
                          type="text"
                          required
                          autoComplete="organization"
                          maxLength={160}
                          value={form.company}
                          onFocus={() => setFocusedField('company')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('company', e.target.value)}
                          aria-invalid={Boolean(errors.company)}
                          placeholder="Restaurant, café, kitchen, or company"
                          className={fieldClasses('company', Boolean(errors.company))}
                        />
                        <AnimatePresence initial={false}>
                          {errors.company && (
                            <motion.p
                              initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center gap-1.5 text-xs text-red-800"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.company}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-email"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Work email <span className="text-[#294B37]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          maxLength={254}
                          value={form.email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="name@company.com"
                          className={fieldClasses('email', Boolean(errors.email))}
                        />
                        <AnimatePresence initial={false}>
                          {errors.email && (
                            <motion.p
                              initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center gap-1.5 text-xs text-red-800"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.email}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Phone number
                        </label>
                        <input
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          maxLength={24}
                          value={form.phone}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          placeholder="+91 ..."
                          className={fieldClasses('phone', Boolean(errors.phone))}
                        />
                        <AnimatePresence initial={false}>
                          {errors.phone && (
                            <motion.p
                              initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center gap-1.5 text-xs text-red-800"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.phone}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Field Group 02: Format & Order Scope */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#20231D]/10">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5B6B55]">
                        02 · Format &amp; order scope
                      </span>
                      <span className="text-[11px] text-[#20231D]/50">500 ML &amp; 750 ML range</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Enquiry type */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-type"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Enquiry type
                        </label>
                        <select
                          id="enquiry-type"
                          name="enquiryType"
                          value={form.enquiryType}
                          onFocus={() => setFocusedField('enquiryType')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('enquiryType', e.target.value)}
                          aria-invalid={Boolean(errors.enquiryType)}
                          className={fieldClasses('enquiryType', Boolean(errors.enquiryType))}
                        >
                          {ENQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Product format */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-product"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Product format
                        </label>
                        <select
                          id="enquiry-product"
                          name="productFormat"
                          value={form.productFormat}
                          onFocus={() => setFocusedField('productFormat')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('productFormat', e.target.value)}
                          aria-invalid={Boolean(errors.productFormat)}
                          className={fieldClasses('productFormat', Boolean(errors.productFormat))}
                        >
                          {PRODUCT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Estimated quantity */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-quantity"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Estimated quantity{' '}
                          {workflowKind === 'order_request' && (
                            <span className="text-[#294B37]">*</span>
                          )}
                        </label>
                        <input
                          id="enquiry-quantity"
                          name="estimatedQuantity"
                          type="text"
                          maxLength={120}
                          required={workflowKind === 'order_request'}
                          value={form.estimatedQuantity}
                          onFocus={() => setFocusedField('estimatedQuantity')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('estimatedQuantity', e.target.value)}
                          aria-invalid={Boolean(errors.estimatedQuantity)}
                          placeholder="e.g. 2,000 units / month or sample kit"
                          className={fieldClasses(
                            'estimatedQuantity',
                            Boolean(errors.estimatedQuantity)
                          )}
                        />
                        <AnimatePresence initial={false}>
                          {errors.estimatedQuantity && (
                            <motion.p
                              initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center gap-1.5 text-xs text-red-800"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.estimatedQuantity}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Delivery city */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="enquiry-city"
                          className="block text-sm font-medium text-[#20231D]"
                        >
                          Delivery city / location
                        </label>
                        <input
                          id="enquiry-city"
                          name="deliveryCity"
                          type="text"
                          maxLength={120}
                          value={form.deliveryCity}
                          onFocus={() => setFocusedField('deliveryCity')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => updateField('deliveryCity', e.target.value)}
                          placeholder="City and state"
                          className={fieldClasses('deliveryCity')}
                        />
                      </div>
                    </div>

                    {workflowKind === 'order_request' && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-[#294B37]/20 bg-[#E9E7DC]/70 px-4 py-3 text-xs leading-relaxed text-[#20231D]/80">
                        <Info className="h-4 w-4 text-[#294B37] shrink-0 mt-0.5" />
                        <span>
                          Order requests are reviewed directly by BioPaatra Products before
                          confirmation. Stock availability, case-pack pricing, and dispatch dates
                          are confirmed directly prior to fulfilment.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#20231D]/10">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5B6B55]">
                        03 · Project note
                      </span>
                      <span className="text-[11px] text-[#20231D]/50">Menu, specs, or timeline</span>
                    </div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-medium text-[#20231D]"
                    >
                      Message <span className="text-[#294B37]">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={5}
                      required
                      maxLength={3000}
                      value={form.message}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share your dishes, questions about specifications, or timeline..."
                      className={fieldClasses('message', Boolean(errors.message))}
                    />
                    <AnimatePresence initial={false}>
                      {errors.message && (
                        <motion.p
                          initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="flex items-center gap-1.5 text-xs text-red-800"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Privacy notice */}
                  <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#20231D]/65">
                    <ShieldCheck className="h-4 w-4 text-[#5B6B55] shrink-0 mt-0.5" />
                    <p>
                      The contact and project details you enter are used solely by BioPaatra
                      Products to respond to your quotation, sample, specification, or order
                      request.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <MagneticControl strength={5}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#294B37] px-7 py-3.5 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] disabled:opacity-65 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isSubmitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                        <span>
                          {isSubmitting
                            ? 'Submitting request...'
                            : workflowKind === 'order_request'
                              ? 'Submit order request'
                              : workflowKind === 'rfq'
                                ? 'Submit quotation request'
                                : 'Submit enquiry'}
                        </span>
                      </button>
                    </MagneticControl>
                    <span className="text-xs text-[#20231D]/55">
                      Required fields are marked with *
                    </span>
                  </div>
                </form>

                {/* Honest Verified / Fallback Response Panels */}
                <AnimatePresence mode="wait">
                  {submissionState?.kind === 'verified' && (
                    <motion.div
                      key="verified"
                      role="status"
                      aria-live="polite"
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="mt-8 rounded-2xl border border-[#294B37]/28 bg-[#E9E7DC] p-6 space-y-4"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#294B37] shrink-0 mt-0.5" />
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-semibold text-[#20231D]">
                              {submissionState.workflowKind === 'order_request'
                                ? 'Order request received for review'
                                : submissionState.workflowKind === 'rfq'
                                  ? 'Quotation request received'
                                  : 'Enquiry received'}
                            </h3>
                            <span className="rounded-md bg-[#294B37] px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-[#F4F1E8] tabular-nums">
                              {submissionState.referenceId}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#20231D]/80">
                            {submissionState.message}
                          </p>
                          <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#20231D]/68">
                            {submissionState.persisted && (
                              <span>• Saved in BioPaatra enquiry log</span>
                            )}
                            {submissionState.internalEmailSent && (
                              <span>• Notification accepted for BioPaatra team</span>
                            )}
                            {submissionState.customerAckSent && (
                              <span>• Acknowledgement email accepted for delivery</span>
                            )}
                            {submissionState.customerAckStatus === 'suppressed' && (
                              <span>
                                • Automated email skipped for this address; save your reference ID above
                              </span>
                            )}
                            {submissionState.deduplicated && (
                              <span>• Duplicate click prevented (existing reference returned)</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 bg-[#FAF8F3] px-5 py-2.5 text-xs font-medium text-[#20231D] hover:border-[#294B37] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <Check className="h-3.5 w-3.5 text-[#294B37]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{copied ? 'Summary copied' : 'Copy reference summary'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleResetForNewEnquiry}
                          className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 bg-transparent px-5 py-2.5 text-xs font-medium text-[#20231D] hover:border-[#294B37] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Start another enquiry</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {submissionState?.kind === 'fallback' && (
                    <motion.div
                      key="fallback"
                      role="alert"
                      aria-live="assertive"
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="mt-8 rounded-2xl border border-[#B07A3B]/40 bg-[#F3ECE0] p-6 space-y-4"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-[#8A5A22] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h3 className="font-display text-base font-semibold text-[#20231D]">
                            {submissionState.headline}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#20231D]/78">
                            {submissionState.message}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={submissionState.mailtoHref}
                          className="inline-flex items-center gap-2 rounded-full bg-[#294B37] px-5 py-2.5 text-xs font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via email client</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 bg-[#FAF8F3] px-5 py-2.5 text-xs font-medium text-[#20231D] hover:border-[#294B37] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <Check className="h-3.5 w-3.5 text-[#294B37]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{copied ? 'Enquiry text copied' : 'Copy enquiry summary'}</span>
                        </button>
                        <a
                          href={SITE_BRAND.phoneHref}
                          className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 bg-[#FAF8F3] px-5 py-2.5 text-xs font-medium text-[#20231D] hover:border-[#294B37] transition-colors tabular-nums"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#294B37]" />
                          <span>Call {SITE_BRAND.phoneDisplay}</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeRise>
          </div>
        </div>
      </section>
    </div>
  );
}
