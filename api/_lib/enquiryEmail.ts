import type { ValidatedEnquiry } from '../../src/lib/enquirySchema.ts';

/**
 * Escapes untrusted user input strictly before inserting into HTML email templates.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMultilineHtml(input: string): string {
  return escapeHtml(input).replace(/\r?\n/g, '<br />');
}

export interface EmailTemplateBundle {
  subject: string;
  html: string;
  text: string;
}

export interface EmailTemplateContext {
  referenceId: string;
  submittedAtIso?: string;
  persisted?: boolean;
  replyToEmail?: string;
  siteUrl?: string | null;
}

const BRAND_PHONE_DISPLAY = '+91 97724 44014';
const BRAND_PHONE_HOURS = '9:00 AM – 8:00 PM, Monday to Sunday';
const DEFAULT_BRAND_EMAIL = 'biopaatraproducts@gmail.com';

function statusStatementForWorkflow(kind: ValidatedEnquiry['workflowKind']): string {
  if (kind === 'rfq') {
    return 'Your quotation request has been received for review. Pricing, minimum order quantities, unit dimensions, and delivery schedules are confirmed directly by BioPaatra Products after reviewing your requirements.';
  }
  if (kind === 'order_request') {
    return 'Your order request has been received for review by the BioPaatra Products team. Please note that this acknowledgement is not a confirmed commercial order—stock availability, final pricing, pack sizes, and dispatch dates will be confirmed directly before fulfilment.';
  }
  return 'Your enquiry has been received by BioPaatra Products. Our team will review your message and follow up directly with confirmed current information.';
}

function customerSubjectForWorkflow(
  kind: ValidatedEnquiry['workflowKind'],
  referenceId: string
): string {
  if (kind === 'rfq') {
    return `BioPaatra received your quotation request — ${referenceId}`;
  }
  if (kind === 'order_request') {
    return `BioPaatra order request received — ${referenceId}`;
  }
  return `BioPaatra received your enquiry — ${referenceId}`;
}

/**
 * Restrained inline botanical line ornament (lightweight, zero external images).
 */
const BOTANICAL_DIVIDER_HTML = `<div style="margin:18px 0;text-align:center;" aria-hidden="true">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td style="border-bottom:1px solid #DFD9CA;height:1px;line-height:1px;font-size:1px;">&nbsp;</td>
      <td style="width:44px;text-align:center;color:#5B6B55;font-size:13px;line-height:1;">&#10047;</td>
      <td style="border-bottom:1px solid #DFD9CA;height:1px;line-height:1px;font-size:1px;">&nbsp;</td>
    </tr>
  </table>
</div>`;

/**
 * Branded internal notification email sent to BioPaatra Products sales/enquiries inbox.
 * Never spoofs the customer as From; uses Reply-To at the transport layer instead.
 */
export function buildInternalNotificationEmail(
  data: ValidatedEnquiry,
  referenceId: string,
  submittedAtIso: string,
  persisted: boolean
): EmailTemplateBundle {
  const workflowBadge =
    data.workflowKind === 'rfq'
      ? 'Quotation Request (RFQ)'
      : data.workflowKind === 'order_request'
        ? 'Order Request (Pending Confirmation)'
        : 'Business Enquiry';

  const subject = `BioPaatra ${workflowBadge} — ${referenceId} (${data.company})`;

  const text = [
    `BioPaatra Products — ${workflowBadge}`,
    `Reference ID: ${referenceId}`,
    `Submitted (UTC): ${submittedAtIso}`,
    `Record Storage: ${persisted ? 'Saved in configured database/store' : 'Email notification only (no external store configured)'}`,
    '',
    `Enquiry Type: ${data.enquiryType}`,
    `Product Format: ${data.productFormat}`,
    `Contact Name: ${data.name}`,
    `Company / Kitchen: ${data.company}`,
    `Customer Email: ${data.email}`,
    `Customer Phone: ${data.phone || 'Not provided'}`,
    `Requested Quantity: ${data.estimatedQuantity || 'To be discussed'}`,
    `Delivery Location: ${data.deliveryCity || 'To be confirmed'}`,
    '',
    'Customer Message:',
    data.message,
    '',
    'Tip: Use Reply in your email client to respond directly to the customer.',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:20px 14px;background-color:#F4F1E8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#20231D;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FAF8F3;border:1px solid #DCD7C9;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="background-color:#294B37;padding:24px 26px;color:#F4F1E8;">
          <p style="margin:0;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#D8C8AE;">BioPaatra Products · Internal Lead Notification</p>
          <h1 style="margin:8px 0 0;font-size:20px;font-weight:600;line-height:1.3;color:#F4F1E8;">${escapeHtml(workflowBadge)}</h1>
          <p style="margin:6px 0 0;font-size:13px;color:#E9E7DC;">Reference: <strong>${escapeHtml(referenceId)}</strong></p>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 26px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:8px 0;color:#5B6B55;width:38%;border-bottom:1px solid #EAE6DA;">Enquiry Type</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;"><strong>${escapeHtml(data.enquiryType)}</strong></td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Product Format</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;">${escapeHtml(data.productFormat)}</td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Contact Name</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;">${escapeHtml(data.name)}</td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Company / Kitchen</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;">${escapeHtml(data.company)}</td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Email</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;"><a href="mailto:${escapeHtml(data.email)}" style="color:#294B37;text-decoration:underline;">${escapeHtml(data.email)}</a></td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Phone</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;">${escapeHtml(data.phone || 'Not provided')}</td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Requested Quantity</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;">${escapeHtml(data.estimatedQuantity || 'To be discussed')}</td></tr>
            <tr><td style="padding:8px 0;color:#5B6B55;border-bottom:1px solid #EAE6DA;">Delivery Location</td><td style="padding:8px 0;border-bottom:1px solid #EAE6DA;">${escapeHtml(data.deliveryCity || 'To be confirmed')}</td></tr>
          </table>
          <div style="margin-top:20px;padding:16px;background-color:#F4F1E8;border-radius:10px;border:1px solid #E2DDD0;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:600;color:#5B6B55;text-transform:uppercase;letter-spacing:0.8px;">Customer Message</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#20231D;">${formatMultilineHtml(data.message)}</p>
          </div>
          ${BOTANICAL_DIVIDER_HTML}
          <p style="margin:0;font-size:12px;line-height:1.5;color:#5B6B55;">
            Reply directly to this email to answer ${escapeHtml(data.name)} (${escapeHtml(data.email)}).<br />
            Submitted (UTC): ${escapeHtml(submittedAtIso)} · Record Storage: ${persisted ? 'Saved' : 'Not configured'}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

/**
 * Branded, focused transactional customer acknowledgement email.
 * Contains zero promotional offers, never implies quote approval or order confirmation,
 * and includes an honest plain-text fallback and monitored reply details.
 */
export function buildCustomerAcknowledgementEmail(
  data: ValidatedEnquiry,
  referenceId: string,
  options?: Pick<EmailTemplateContext, 'replyToEmail' | 'siteUrl'>
): EmailTemplateBundle {
  const statusCopy = statusStatementForWorkflow(data.workflowKind);
  const subject = customerSubjectForWorkflow(data.workflowKind, referenceId);
  const replyMailbox = options?.replyToEmail?.trim() || DEFAULT_BRAND_EMAIL;
  const siteUrl = options?.siteUrl ?? null;

  const heading =
    data.workflowKind === 'rfq'
      ? 'Quotation request received'
      : data.workflowKind === 'order_request'
        ? 'Order request received for review'
        : 'Enquiry received';

  const inboxNote =
    'If you do not see our response, please check your Spam or Updates folder. You can add our verified address to your contacts to make future replies easier.';

  const text = [
    `Hello ${data.name},`,
    '',
    'Thank you for contacting BioPaatra Products.',
    statusCopy,
    '',
    'Request Summary:',
    `Reference ID: ${referenceId}`,
    `Enquiry Type: ${data.enquiryType}`,
    `Product Format: ${data.productFormat}`,
    `Estimated Quantity: ${data.estimatedQuantity || 'To be discussed'}`,
    `Delivery City: ${data.deliveryCity || 'To be confirmed'}`,
    '',
    `To add details or follow up, reply directly to this email (${replyMailbox}) with your reference number, or call ${BRAND_PHONE_DISPLAY} (${BRAND_PHONE_HOURS}).`,
    '',
    inboxNote,
    ...(siteUrl ? ['', `Website: ${siteUrl}`] : []),
    '',
    'Warm regards,',
    'BioPaatra Products — Packaging a greener tomorrow.',
  ].join('\n');

  const siteLinkHtml = siteUrl
    ? `<br /><a href="${escapeHtml(siteUrl)}" style="color:#294B37;text-decoration:underline;">${escapeHtml(
        siteUrl.replace(/^https?:\/\//, '')
      )}</a>`
    : '';

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:20px 14px;background-color:#F4F1E8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#20231D;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FAF8F3;border:1px solid #DCD7C9;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="background-color:#294B37;padding:24px 26px;color:#F4F1E8;">
          <p style="margin:0;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#D8C8AE;">BioPaatra Products</p>
          <h1 style="margin:8px 0 0;font-size:21px;font-weight:600;line-height:1.3;color:#F4F1E8;">${escapeHtml(heading)}</h1>
          <p style="margin:6px 0 0;font-size:13px;color:#E9E7DC;">Reference number: <strong>${escapeHtml(referenceId)}</strong></p>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 26px;font-size:14px;line-height:1.65;color:#20231D;">
          <p style="margin:0 0 14px;">Hello ${escapeHtml(data.name)},</p>
          <p style="margin:0 0 18px;">${escapeHtml(statusCopy)}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:13px;background-color:#F4F1E8;border-radius:10px;border:1px solid #E2DDD0;">
            <tr><td style="padding:10px 14px;color:#5B6B55;width:40%;border-bottom:1px solid #E2DDD0;">Reference ID</td><td style="padding:10px 14px;border-bottom:1px solid #E2DDD0;"><strong>${escapeHtml(referenceId)}</strong></td></tr>
            <tr><td style="padding:10px 14px;color:#5B6B55;border-bottom:1px solid #E2DDD0;">Enquiry Type</td><td style="padding:10px 14px;border-bottom:1px solid #E2DDD0;">${escapeHtml(data.enquiryType)}</td></tr>
            <tr><td style="padding:10px 14px;color:#5B6B55;border-bottom:1px solid #E2DDD0;">Product Format</td><td style="padding:10px 14px;border-bottom:1px solid #E2DDD0;">${escapeHtml(data.productFormat)}</td></tr>
            <tr><td style="padding:10px 14px;color:#5B6B55;border-bottom:1px solid #E2DDD0;">Estimated Quantity</td><td style="padding:10px 14px;border-bottom:1px solid #E2DDD0;">${escapeHtml(data.estimatedQuantity || 'To be discussed')}</td></tr>
            <tr><td style="padding:10px 14px;color:#5B6B55;">Delivery City</td><td style="padding:10px 14px;">${escapeHtml(data.deliveryCity || 'To be confirmed')}</td></tr>
          </table>
          <p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:#20231D;">
            Need to add details? Reply directly to this email with your reference ID, write to
            <a href="mailto:${escapeHtml(replyMailbox)}" style="color:#294B37;text-decoration:underline;">${escapeHtml(replyMailbox)}</a>,
            or call <span style="white-space:nowrap;">${BRAND_PHONE_DISPLAY}</span> (${BRAND_PHONE_HOURS}).
          </p>
          ${BOTANICAL_DIVIDER_HTML}
          <p style="margin:0 0 14px;font-size:12px;line-height:1.6;color:#5B6B55;">
            ${escapeHtml(inboxNote)}
          </p>
          <p style="margin:0;font-size:12px;line-height:1.6;color:#5B6B55;">
            <strong>BioPaatra Products</strong> — Packaging a greener tomorrow.${siteLinkHtml}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}
