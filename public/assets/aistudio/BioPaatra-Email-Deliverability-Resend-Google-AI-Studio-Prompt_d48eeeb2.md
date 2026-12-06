# BIOPAATRA PRODUCTS — EMAIL DELIVERABILITY & INBOX PLACEMENT MASTER PROMPT
## Google AI Studio Build Mode | GoDaddy DNS + Vercel + Resend

You are acting as a senior email deliverability engineer, application security engineer, transactional email architect and Vercel backend engineer.

I am building BioPaatra Products using:
- **GoDaddy** for official domain registration and DNS management (if GoDaddy nameservers are authoritative).
- **Vercel** for website hosting and server-side functions.
- **Resend** for transactional email delivery.
- A dedicated business mailbox provider (to be confirmed) for receiving and replying to customer emails.
- **Supabase** may be used for storing quotation requests, enquiries and order requests.

Your task is to inspect the existing project and implement a reliable, properly authenticated email system for quotation requests, enquiry confirmations, order-request acknowledgements and business notifications.

This is an in-place enhancement. Preserve the existing website, design, routes, forms, product data and functionality. Do not rebuild the website.

---

# 0. IMPORTANT REALITY: DO NOT PROMISE PRIMARY TAB PLACEMENT

No sender-side code, DNS record, Resend setting or email template can guarantee that Gmail places every message in the **Primary** tab.

Gmail automatically categorises messages based on its own classification, recipient behaviour and inbox settings. Legitimate automated confirmations may appear in **Updates** rather than Primary. Other providers have their own inbox classification systems.

Therefore:
- Optimise for authenticated delivery to the recipient's inbox and avoidance of spam/junk/quarantine.
- Improve sender reputation and make transactional messages recognisably relevant and expected.
- Do not attempt to trick Gmail's classifier.
- Do not promise “100% Primary inbox delivery”.
- Distinguish successful delivery to the mailbox provider from placement in Primary, Promotions, Updates or Spam.
- Explain to the website owner that Primary tab placement is not under the sender's direct control.

The goal is **high-quality, authenticated, reliable transactional email delivery**, not manipulation of inbox categories.

---

# 1. PRESERVATION AND AUDIT FIRST

Before changing anything, inspect:
- current email implementation;
- current Resend integration, if present;
- existing form handlers and Vercel API functions;
- current From, Reply-To and recipient settings;
- existing DNS configuration documented in the project;
- GoDaddy domain and nameserver status, if the actual domain is known;
- mailbox provider (Google Workspace, Microsoft 365, GoDaddy email or other);
- database and enquiry persistence;
- environment variable names and references;
- email HTML templates;
- provider event/webhook handlers;
- existing quotation, enquiry and order-request workflows.

Preserve all working forms, field names, validation, API contracts, database schemas, routes and templates unless a specific defect requires a targeted correction.

Do not invent the actual domain, addresses, DNS records, provider keys, mailbox provider or sender identities. Use clear placeholders until the owner supplies them.

Do not print, expose or commit any secrets.

---

# 2. DOMAIN AND SENDER IDENTITY ARCHITECTURE

Use the real BioPaatra domain after it has been purchased from GoDaddy.

Recommend a dedicated sending subdomain to separate transactional sending reputation from the main website/mailbox domain, for example:
- `notify.YOURDOMAIN.TLD`
- or `mail.YOURDOMAIN.TLD`

Do not hardcode either example until the owner chooses a domain structure and Resend confirms the required records.

Possible sender identities, to be configured only after verification:
- `BioPaatra Enquiries <enquiries@YOURDOMAIN.TLD>`
- `BioPaatra Notifications <notifications@YOURDOMAIN.TLD>`
- `BioPaatra Sales <sales@YOURDOMAIN.TLD>`

If using a dedicated sending subdomain, use an authenticated From address under that configured sending domain, for example `enquiries@notify.YOURDOMAIN.TLD`, if supported by the selected Resend configuration.

Use a real monitored business mailbox for Reply-To, such as `sales@YOURDOMAIN.TLD`, once the owner confirms that mailbox exists and can receive replies.

Rules:
- The visible From identity must accurately identify BioPaatra.
- Never use the customer's email address as the From address.
- For internal notifications, set Reply-To to the customer's validated email where appropriate so staff can reply directly.
- For customer acknowledgements, set Reply-To to the monitored BioPaatra sales/enquiry mailbox.
- Do not use `no-reply@` when a monitored reply channel is available.
- Keep sender addresses stable for each message category.
- Do not pretend a mailbox exists before it is configured and tested.

---

# 3. GO-DADDY DNS AUTHENTICATION — SPF, DKIM AND DMARC

Inspect which DNS provider is actually authoritative. GoDaddy DNS is authoritative only if the domain uses GoDaddy nameservers.

Before changing records:
1. Inventory the current DNS zone.
2. Identify existing MX, SPF, DKIM, DMARC, CAA and provider verification records.
3. Identify which records belong to the business mailbox provider and which belong to Resend.
4. Record existing values before making changes.
5. Preserve all unrelated records.
6. Never replace nameservers or delete email records without explicit owner approval.

## A. SPF
- Obtain the exact SPF instructions from the current Resend dashboard/docs and the business mailbox provider.
- Ensure every legitimate sender is authorised.
- Do not create multiple SPF TXT records for the same hostname.
- Merge authorised SPF mechanisms correctly where multiple services send from the same domain.
- Avoid exceeding SPF DNS lookup limits.
- Do not copy a generic SPF string into production without provider-specific confirmation.
- Verify SPF on the actual sending domain.

## B. DKIM
- Configure the exact DKIM records supplied by Resend.
- Configure mailbox-provider DKIM separately if needed.
- Ensure DKIM signing is enabled for transactional messages.
- Verify the DKIM selector and signing domain.
- Confirm DKIM passes on delivered test messages.

## C. DMARC
- Create a valid DMARC record for the organisational domain and any required sending subdomain policy.
- Begin with a monitoring policy such as `p=none` while verifying every legitimate sender and reviewing aggregate reports.
- Configure a valid reporting mailbox or reporting service if available.
- Verify SPF/DKIM alignment with the visible From domain.
- Do not jump to `p=quarantine` or `p=reject` until all legitimate systems are inventoried and consistently passing.
- Recommend moving toward enforcement after the owner reviews reports and confirms alignment.
- Do not invent a reporting mailbox or DNS record.

## D. Alignment
Verify that:
- SPF passes for the envelope/return-path domain where applicable;
- DKIM passes and uses an appropriate signing domain;
- DMARC passes with alignment to the visible From domain;
- the visible From identity is consistent and not spoofed.

For every DNS change, output a clear record table:
| Host/Name | Type | Exact value from provider | Purpose | Existing record action | Verification |
Do not output example values as though they are verified. Mark each record as “provider-provided”, “owner must add” or “verified”.

---

# 4. RESEND IMPLEMENTATION

Use the current official Resend SDK and API. Check current documentation and package versions before implementation.

Requirements:
- Send transactional email only from server-side Vercel functions or the existing secure backend.
- Keep `RESEND_API_KEY` only in server-side environment variables.
- Never expose it through frontend variables, browser bundles, source maps, client-side code or logs.
- Use one stable client/server integration and reuse it.
- Validate every API request server-side.
- Return a truthful API status to the frontend.
- Save the enquiry/request before sending email when a persistent database is configured.
- If database persistence succeeds but Resend fails, retain the record, mark notification as failed/pending and retry safely.
- Do not erase a quotation request because an email delivery attempt failed.
- Add idempotency or safe duplicate prevention for repeated submissions.
- Capture Resend message IDs for diagnostics.
- Handle provider API errors and rate limits.
- Do not log API keys, full email bodies or unnecessary customer personal data.

## Resend event webhooks
If supported and available for the configured Resend account:
- receive delivery, bounce, complaint, delayed and suppression events;
- verify webhook signatures using the official Resend verification method;
- store relevant event state against the message/request record;
- handle retries and duplicate webhook delivery idempotently;
- never accept an unsigned webhook as trusted;
- do not report “delivered” based solely on a successful API response.

Keep the statuses distinct:
- `accepted_by_provider`
- `sent`
- `delivered` (only after provider event confirms acceptance by recipient mail server)
- `bounced`
- `complained`
- `suppressed`
- `delivery_delayed`
- `failed`

A provider's “delivered” event still does not prove Gmail Primary placement.

---

# 5. MESSAGE TYPES AND SENDING PRACTICES

Separate messages by purpose. Do not mix transactional messages with promotions.

## A. Customer transactional messages
Examples:
- quotation request acknowledgement;
- product enquiry acknowledgement;
- order-request received acknowledgement;
- request status update;
- quotation response, only when staff has actually prepared it.

These must:
- relate directly to an action the customer just took or an active business conversation;
- contain accurate information;
- use a clear subject line;
- identify BioPaatra and the actual request;
- show an enquiry/reference number if one exists;
- explain what happens next without making unapproved promises;
- include useful reply/contact information;
- contain a simple plain-text version and clean HTML version.

Do not add unrelated promotional banners, newsletters, sales offers or excessive marketing links to transactional confirmations.

## B. Internal business notifications
Send the appropriate team an actionable notification containing:
- request type;
- enquiry/reference ID;
- product and capacity;
- requested quantity;
- customer/company name;
- customer phone and email;
- delivery location if supplied;
- customer message;
- secure link to the admin record if an authenticated admin interface exists.

Do not include unnecessary personal data.

## C. Marketing/subscription messages
Do not send promotional messages to customers merely because they submitted a quotation or enquiry form.

If a separate marketing subscription feature exists:
- require clear, explicit opt-in;
- do not pre-check consent;
- store consent time, source and preference;
- provide a visible unsubscribe link;
- implement one-click unsubscribe where applicable, especially for bulk Gmail sending requirements;
- process unsubscribes promptly;
- suppress opted-out recipients from marketing sends;
- never unsubscribe a transactional customer communication that is necessary to fulfil an active request unless legally/operationally required.

## D. Sender consistency
Use consistent, authentic From addresses per category, for example:
- quotations: `enquiries@...`
- request notifications: `notifications@...`
- sales conversations/quotes: `sales@...`

Choose actual addresses only after the domain and mailbox setup is confirmed. Avoid frequent sender-address changes.

---

# 6. EMAIL CONTENT AND TEMPLATE QUALITY

Create high-quality, accessible transactional templates that look like BioPaatra:
- warm ivory background;
- forest-green details;
- charcoal typography;
- restrained botanical line illustration;
- simple, mobile-first layout;
- clear BioPaatra identity;
- readable plain-text fallback.

Keep message size reasonable.

Avoid:
- image-only emails;
- excessive large images;
- very large HTML payloads;
- hidden text or hidden links;
- misleading or sensational subject lines;
- all-caps urgency;
- fake reply/thread headers;
- URL shorteners;
- irrelevant attachments;
- suspicious tracking links;
- too many links;
- unrelated promotional content;
- heavy scripts or CSS unsupported by email clients.

Use clear subjects, for example:
- `BioPaatra received your quotation request — BP-[reference]`
- `BioPaatra received your enquiry — BP-[reference]`
- `BioPaatra order request received — BP-[reference]`

The actual wording must reflect the workflow status. A request receipt is not a quote approval or confirmed order.

Include:
- `From` with a clear real brand identity;
- valid `Reply-To`;
- accurate `To` and `Subject`;
- plain-text alternative;
- correct date and message headers;
- valid, visible links;
- no malformed HTML.

For internal notification messages, make replying to the original customer convenient without spoofing the customer's sender address.

---

# 7. SENDING REPUTATION AND NEW-DOMAIN WARM-UP

The domain may be new. Do not send a large volume immediately.

Implement a conservative, legitimate start:
1. Verify SPF, DKIM and DMARC before sending.
2. Start with low-volume, expected transactional messages.
3. Use real website submissions and genuine internal tests.
4. Increase volume gradually and consistently as legitimate demand grows.
5. Do not use purchased recipient lists.
6. Do not use fake engagement, bot traffic or “email warm-up” networks.
7. Do not rotate domains to evade reputation problems.
8. Never send unsolicited bulk sales mail from the transactional stream.
9. Remove or suppress hard-bounced addresses and recipients who complained.
10. Honour opt-outs for marketing mail.

For a low-volume B2B website, do not impose a fake high-volume warm-up schedule. Match sending volume to genuine customer demand.

Track:
- provider acceptance;
- actual delivery events;
- hard bounces;
- soft bounces/delays;
- complaints;
- suppressions;
- authentication failures;
- API errors.

Use conservative monitoring goals:
- aim to keep user-reported spam rates below 0.1%;
- prevent spam rates reaching 0.3% or higher;
- investigate every complaint and hard bounce;
- pause problematic sends if complaints or bounces rise.

Do not remove a suppressed address simply to force another delivery. Suppression protects sender reputation.

---

# 8. GMAIL PRIMARY, UPDATES, PROMOTIONS AND SPAM — HONEST HANDLING

Gmail controls tab classification. The sender cannot force a message into Primary.

Improve the chance of appropriate inbox placement by:
- using strong authentication;
- aligning SPF/DKIM/DMARC;
- keeping sender identity stable;
- sending expected, requested messages only;
- using accurate subject lines and headers;
- keeping transactional messages focused and free of unrelated promotions;
- maintaining good list hygiene;
- avoiding spam complaints and hard bounces;
- using a real monitored reply address;
- ensuring links and content are trustworthy and relevant.

Do not:
- manipulate headers to impersonate replies;
- add fake `Re:` or `Fwd:` subject prefixes;
- disguise marketing as a personal one-to-one email;
- use deceptive display names;
- hide content or links;
- instruct users to bypass Gmail security;
- add deceptive wording just to influence inbox placement.

If an email appears in Updates rather than Primary but is delivered and authenticated, classify that as **delivered, provider-categorised outside Primary**, not as a technical delivery failure.

You may include a polite optional note in the first customer acknowledgement:
“If you do not see our response, please check your Spam or Updates folder. You can add our verified address to your contacts to make future replies easier.”
Do not tell recipients that this guarantees Primary placement.

---

# 9. MONITORING AND DIAGNOSTICS

Configure Google Postmaster Tools for the organisational sending domain where appropriate:
- verify domain ownership;
- monitor domain reputation;
- monitor IP reputation where available;
- monitor authentication rates;
- monitor user-reported spam rates;
- check delivery errors and feedback;
- review trends rather than relying on one test message.

Use Resend's current dashboard, delivery insights, suppression views and event data.

Maintain a diagnostic guide:
- Gmail Spam folder;
- Gmail Updates/Promotions classification;
- Gmail message “Show original” authentication results;
- Outlook Junk/quarantine;
- provider event timeline;
- hard-bounce and complaint diagnosis;
- DNS propagation and authentication verification.

When a message is not in Primary:
1. confirm if it was delivered;
2. inspect Gmail classification;
3. inspect SPF, DKIM and DMARC;
4. inspect sender and domain reputation;
5. review content and recipient expectations;
6. inspect bounce/complaint/suppression status;
7. make evidence-based corrections.

Do not assume Primary tab classification is a DNS problem.

---

# 10. GO-DADDY DNS AND BUSINESS MAILBOX PROTECTION

The website domain is registered at GoDaddy; Vercel hosts the site; Resend sends transactional messages; the business mailbox provider may be a separate service.

Before changing DNS:
- identify the authoritative nameservers;
- inspect existing MX, SPF, DKIM, DMARC and provider verification records;
- preserve records for Google Workspace, Microsoft 365, GoDaddy Professional Email or any other active mailbox provider;
- obtain exact DNS instructions from Resend and the mailbox provider;
- avoid multiple SPF records for the same hostname;
- do not overwrite existing MX records;
- do not change nameservers without owner approval;
- provide exact copyable DNS records and explain each one;
- never invent record values.

The website's Vercel A/CNAME records must coexist with mail DNS. Connecting the website must not break business email.

---

# 11. VERCEL PRODUCTION IMPLEMENTATION

- Use server-side Vercel Functions (or existing server backend) for Resend API calls.
- Keep `RESEND_API_KEY` as a server-only Vercel environment variable.
- Configure values separately for Local, Preview and Production environments.
- Never expose secrets via `VITE_` or other public browser variables.
- Verify serverless function runtime and supported Node.js version.
- Handle function errors, timeouts and provider rate limits.
- Use Vercel logs with safe request IDs, not full customer email contents.
- Ensure preview deployment can test using a safe test sender/recipient configuration.
- Do not send real customer emails from Preview.
- Ensure production domain uses the approved canonical hostname.
- Verify email links use the real production domain, not preview deployment URLs.
- Keep CORS restrictive and use same-origin API requests where appropriate.
- Do not deploy to Production or change DNS without explicit owner approval.

---

# 12. END-TO-END EMAIL TEST PLAN

Use controlled test mailboxes that the owner controls. Test multiple mailbox providers where possible:
- Gmail personal account;
- Google Workspace mailbox;
- Outlook/Microsoft mailbox;
- other mailbox provider used by actual customers.

Test cases:
1. Valid quotation request triggers database record, internal notification and customer acknowledgement.
2. Valid enquiry triggers the correct notification and acknowledgement.
3. Valid order request triggers only an accurate receipt, not a false order confirmation.
4. Invalid customer email is rejected.
5. Repeated submission does not create duplicate records or duplicate email.
6. Database failure does not claim successful receipt.
7. Email provider failure does not erase a saved request.
8. Bounced address is suppressed appropriately.
9. Complaint event is processed and recipient is suppressed from further non-essential email.
10. Customer reply goes to a monitored BioPaatra mailbox.
11. Internal staff can reply to the actual customer address via Reply-To.
12. Email renders correctly on desktop and mobile.
13. Plain-text fallback is readable.
14. SPF, DKIM and DMARC pass on the received message.
15. Check the Gmail category (Primary, Updates, Promotions or Spam) and record what actually happened.
16. Verify Outlook/Junk result as a separate provider-specific outcome.

For each test, record:
- date/time;
- sending domain;
- sender address;
- recipient provider;
- Resend message ID;
- provider delivery status;
- SPF result;
- DKIM result;
- DMARC result/alignment;
- inbox folder/tab observed by the controlled recipient;
- issue and resolution.

Do not claim a message landed in Primary unless the actual controlled mailbox was inspected.

---

# 13. OWNER CONFIGURATION REQUIRED

Do not invent these values. Provide an owner checklist for:
- purchased official domain;
- selected sending subdomain;
- verified From address;
- monitored Reply-To/business mailbox;
- actual mailbox provider;
- Resend account and API key;
- exact Resend DNS records;
- existing MX/SPF/DKIM records;
- DMARC policy/report mailbox;
- Vercel Preview and Production environment variables;
- controlled test recipient addresses;
- Google Postmaster Tools domain verification.

Never ask the owner to paste passwords, one-time codes, API keys or recovery codes into the chat or prompt. Give secure dashboard instructions.

---

# 14. FINAL REPORT

At completion, produce these tables:

### A. Email authentication
| Domain | SPF | DKIM | DMARC | Alignment | Result |

### B. Transactional flows
| Flow | Database record | Internal email | Customer email | Actual test result |

### C. Provider delivery
| Message type | Provider accepted | Delivered event | Bounce/complaint | Notes |

### D. Inbox placement
| Test mailbox | Provider | Folder/category | Authentication | Evidence |

### E. DNS protection
| Record | Existing value preserved? | New value required? | Verified? |

### F. Remaining owner actions
List real missing setup items only.

### G. Final status
Choose one:
- `EMAIL DELIVERABILITY CONFIGURED — TESTED`
- `READY AFTER OWNER DNS / MAILBOX CONFIGURATION`
- `NOT READY — AUTHENTICATION OR DELIVERY ISSUES REMAIN`

Also include this explicit statement:
“Primary tab placement cannot be guaranteed by the sender. The tests verify authentication, provider delivery and the observed mailbox category for the controlled test recipients.”

---

# FINAL INSTRUCTION

Build a trustworthy transactional email system for BioPaatra using Resend and the GoDaddy-registered domain, delivered through the Vercel backend.

Preserve the current website and all existing quotation/enquiry/order workflows. Authenticate the sending domain correctly, protect the business mailbox DNS records, use accurate and focused transactional content, monitor reputation, handle bounces and complaints, and test with real controlled recipient mailboxes.

Do not promise 100% Primary inbox placement. Do not fake delivery success. Do not manipulate Gmail tabs. Do not expose secrets. Do not modify DNS or deploy to production without the owner's approval.

Inspect the current project, implement the actual integration, test all available paths and report precisely what is configured, verified, blocked and still awaiting owner action.

---

## Official references used

- Gmail sender guidelines and authentication: https://support.google.com/mail/answer/81126
- Gmail sender guidelines FAQ: https://support.google.com/mail/answer/14229414
- Gmail inbox categories and tabs: https://support.google.com/mail/answer/3094499
- Gmail inbox layouts: https://support.google.com/mail/answer/18522
- Google Postmaster Tools: https://postmaster.google.com/
- Resend deliverability guide: https://resend.com/guides/email/deliverability/why-emails-go-to-spam
- Resend new-domain warm-up guide: https://resend.com/guides/email/new-domain-emails-going-to-spam
- Resend suppression visibility: https://resend.com/changelog/email-suppression-visibility
- Resend email deliverability tips: https://resend.com/blog/top-10-email-deliverability-tips

Research note: inbox placement is controlled by mailbox providers and recipient settings, not by a guaranteed sender-side option. Gmail states that Primary contains messages from people the recipient knows and messages that do not appear in other categories; automated notifications may be categorised elsewhere. Gmail recommends authentication, aligned domains, clear sender identity, expected messages and low spam rates. Resend recommends SPF, DKIM, DMARC, focused message content, consistent sending, list hygiene and gradual sending from new domains. This prompt asks the implementation agent to improve all controllable factors and measure actual outcomes without promising Primary placement.
