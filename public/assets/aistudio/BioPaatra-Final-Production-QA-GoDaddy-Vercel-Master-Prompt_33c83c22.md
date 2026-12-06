# BIOPAATRA PRODUCTS — FINAL PRODUCTION READINESS, QA, BUSINESS FLOWS & VERCEL DEPLOYMENT PROMPT
## Preservation-first final release audit | Google AI Studio Build Mode

You are acting as a principal software engineer, QA lead, application security engineer, B2B workflow architect and Vercel deployment specialist.

I already have an established BioPaatra Products website. The intended infrastructure is **GoDaddy for domain registration (and DNS management when GoDaddy nameservers remain authoritative) and Vercel for website hosting/deployment**. I will purchase the official domain through GoDaddy and connect it to the Vercel project. Your task is to take the **CURRENT PROJECT** and make it production-ready through a rigorous audit, bug fixing, business-flow verification, security hardening, reliability improvements and deployment preparation for this exact setup.

This is a final production-readiness pass, not a redesign or rebuild.

The priorities are:
1. Preserve all existing working features and approved design.
2. Find and fix bugs without introducing regressions.
3. Make quotation, enquiry and order-request workflows genuinely work end to end.
4. Verify all customer communication channels, especially phone and email.
5. Make the application reliable, secure and correctly configured for Vercel, using a domain registered at GoDaddy.
6. Test the complete website across routes, devices and failure states.
7. Produce a clear release report and identify anything that still requires my real business credentials, domain settings or approval.

---

# 0. ABSOLUTE PRESERVATION RULES

Treat the current website as the approved production candidate.

**Do not rebuild, redesign, simplify, replace, remove or silently change existing features.**

Preserve:
- the existing sunset-field hero exactly as it currently is;
- the homepage content below the hero;
- all existing pages, sections and routes;
- the current logo, brand system, product photos and approved visual design;
- all four product variants and their current information;
- all navigation, footer, links, buttons and calls to action;
- product catalogue, filters, detail pages and comparison features;
- existing accordions, tabs, galleries, carousels and animations;
- existing enquiry, quotation, contact and order forms;
- all current validation, submission logic and confirmation/error states;
- current integrations, databases, analytics, APIs, webhooks and third-party services;
- existing SEO metadata, structured data and redirects where present;
- current responsive/mobile functionality.

Before editing, inspect and document the existing application. Make targeted, additive and reversible changes. If a working feature is unclear, preserve it and investigate rather than replacing it.

Do not claim that a feature works until you have tested it.

---

# 1. PHASE ONE — COMPLETE TECHNICAL AND FUNCTIONAL AUDIT

Inspect the complete project before changing code.

Audit:
- package.json and lockfile;
- framework and build tooling;
- React version and routing library;
- TypeScript/JavaScript configuration;
- all components and routes;
- all product and business data;
- forms, validation and submission handlers;
- API endpoints and serverless functions;
- database connections and schema;
- email provider and email templates;
- phone, WhatsApp and other contact links;
- CRM, order management, analytics and payment integrations, if any;
- environment variable references;
- current Vercel configuration;
- image/font/static asset paths;
- SEO, metadata, sitemap and robots files;
- error boundaries, loading states and logging;
- responsive styles and accessibility;
- existing automated tests and CI configuration.

Create a feature inventory with:
- feature name;
- page/component;
- expected behaviour;
- current implementation;
- test method;
- test result;
- any required credentials or external configuration.

Use the current code as the source of truth. Do not assume that planned features are implemented.

## Baseline preservation
Before editing:
- create a Git checkpoint/branch if Git is available;
- preserve the current working state;
- avoid broad file rewrites;
- record existing routes and form field names;
- identify existing environment variables and integrations;
- note current build command and output directory.

Never print, expose or commit existing secrets.

---

# 2. PHASE TWO — QUOTATION, ENQUIRY AND ORDER WORKFLOWS

These are business-critical. Test and repair the complete workflow, not just the visual forms.

First identify which workflows already exist. Preserve their current design and fields wherever possible.

Clearly distinguish these customer actions:

## A. Product quotation / Request for Quote (RFQ)

Expected flow:
1. Customer opens the quotation form from a product or CTA.
2. Selected product and capacity are correctly carried into the form.
3. Customer can provide name, company, email, phone, quantity, delivery location, required date (if currently supported) and message.
4. Client-side validation gives immediate, helpful feedback.
5. Server-side validation independently checks submitted data.
6. Server stores the request in the existing database/CRM or configured persistent store.
7. The business receives an internal quotation notification.
8. Customer receives an acknowledgement email with a reference number, if email service is configured.
9. Customer sees an honest confirmation state.
10. The business can identify, retrieve and follow up on the request.

Verify:
- product references are correct;
- product query parameters are not lost;
- quantity validation works;
- email and phone formats are validated;
- duplicate submissions are prevented or safely detected;
- request content is not silently truncated;
- backend errors are handled gracefully;
- email failure does not silently erase a successfully stored request;
- a failed database write never produces a fake success message.

Do not invent prices, quotes, MOQs or delivery lead times.

## B. General business enquiry

Expected flow:
1. Customer selects a meaningful enquiry type.
2. Required details are validated.
3. Enquiry is submitted to the actual configured endpoint.
4. Enquiry is durably recorded.
5. Internal team notification is sent.
6. Customer acknowledgement is sent when configured.
7. A unique enquiry reference is created.
8. Confirmation/error messages accurately reflect the backend result.

Test valid and invalid submissions.

## C. Order request / Order placement

First determine what the existing website actually supports.

**Distinguish an order enquiry from a confirmed commercial order.**

If the site only supports B2B order requests:
- preserve this model;
- collect required product, quantity, delivery and buyer details;
- save the request;
- notify the business;
- give the user an acknowledgement that the request has been received for review;
- do not label it a confirmed order;
- do not imply that stock, price, delivery date or fulfilment has been approved.

If a genuine ecommerce checkout/order-management/payment integration already exists:
- preserve that system;
- verify cart → checkout → order creation → payment provider → verified payment event → confirmation;
- verify server-side order totals and product identifiers;
- verify webhook signatures;
- use idempotency to prevent duplicate orders/payments;
- maintain accurate payment/order states only where supported;
- never trust a client-side “payment successful” value;
- never store raw card data or payment credentials;
- never fabricate an order confirmation.

Do not add a payment gateway or turn an enquiry form into checkout unless the business explicitly has a configured provider and the current project is intended to support payments.

## Workflow resilience
For all forms:
- use schema-based server-side validation;
- normalise and validate email and telephone fields;
- trim strings and enforce field length limits;
- reject malformed content and unexpected fields;
- protect against injection and unsafe HTML;
- return structured, predictable API responses;
- add request IDs for support/debugging;
- prevent double-click duplicate submissions;
- use idempotency keys where appropriate;
- provide clear user-facing errors;
- preserve submitted data after recoverable validation/network failures where safe;
- never expose stack traces, secrets or internal service errors to the browser.

If a database and email service are both configured, store the business request reliably and send notifications. Consider a durable notification/outbox or retry approach so a temporary email failure does not lose the lead. Track notification status separately from the saved enquiry.

---

# 3. PHASE THREE — EMAIL DELIVERY MUST ACTUALLY WORK

Inspect the current email integration first. Preserve the existing provider and templates if they are correctly configured.

If no real provider exists, propose and implement a server-side integration suitable for the existing framework and Vercel. Do not pretend that a `mailto:` link is a transactional email backend.

## Required email paths
Where configured:
- internal notification to the verified BioPaatra sales/enquiry address;
- customer acknowledgement to the customer's validated email;
- quotation request acknowledgement;
- order-request acknowledgement;
- contact enquiry acknowledgement;
- optional follow-up/status messages only if the current workflow supports them.

## Email quality
- Use branded, responsive HTML email templates with plain-text alternatives.
- Include a clear subject, enquiry/order reference and submitted details.
- Use the verified company sending domain.
- Set `Reply-To` to the validated customer address when appropriate.
- Never put arbitrary customer-supplied email addresses in the sender `From` field.
- Avoid sending sensitive data unnecessarily.
- Ensure templates render on mobile and common email clients.
- Use safe HTML escaping for user-entered content.
- Include only accurate statements about request status.
- Never say a quote is approved or an order is confirmed unless the backend workflow confirms it.

## Email deliverability
Check and document:
- sending domain verification;
- SPF;
- DKIM;
- DMARC policy and alignment;
- sender/from address;
- reply-to behaviour;
- provider account/API status;
- production sending restrictions;
- bounce and provider error handling.

Do not invent DNS records. Produce the exact records required by the selected provider, based on its current dashboard/documentation, and mark them for the domain administrator to add and verify.

Use a trusted email provider through a server-side API/SDK. Keep API keys on the server only.

## Test email process
- Use a verified test recipient or provider test mode.
- Verify internal notification and customer acknowledgement separately.
- Verify subject, body, links, sender and reply-to.
- Test provider failure and retry behaviour.
- Never send repeated test messages to real customers.
- Never report “email working” only because the frontend displayed a success message.

---

# 4. PHASE FOUR — PHONE, WHATSAPP AND EVERY CONTACT CHANNEL

Inspect every displayed phone number, email address, WhatsApp link, social link and contact CTA across every page and the footer.

## Phone
- Confirm the displayed business phone number matches the verified business contact supplied in the project/configuration.
- Use international format consistently where appropriate.
- Make mobile phone links use `tel:+...`.
- Verify the number in header, footer, contact page, enquiry CTAs and structured data is consistent.
- Do not invent or substitute a phone number.
- Test the rendered link target and formatting. Actual call connection requires a real device/network test and must not be claimed from static inspection alone.

## Email
- All contact email links must use the correct `mailto:` destination if intended to open email.
- Transactional forms must use the real server-side email provider.
- Keep the public contact address consistent on every page.
- Test subject/body prefill if mailto is used.
- Verify no placeholder address remains in production copy or metadata.

## WhatsApp
If the website currently includes WhatsApp:
- verify the destination number;
- verify country code and `wa.me` link formatting;
- make sure CTAs open the correct conversation;
- prefill only a sensible, non-sensitive opening message;
- ensure the action works on mobile and desktop.
Do not add WhatsApp or invent a number if it is not configured.

## Social media and other channels
- Verify every Instagram, LinkedIn, Facebook, YouTube or other social destination.
- Remove or repair placeholder `#` links.
- Confirm external links use appropriate secure target/rel attributes.
- Do not invent social handles or external pages.

Create a central contact configuration so the same verified phone, email and social links are used across header, footer, contact page and structured data. Do not hardcode several inconsistent copies.

Create a contact-channel verification matrix showing destination, rendered link, verification method and result.

---

# 5. PHASE FIVE — BACKEND, DATA AND SECURITY

Keep the current backend and data store if reliable. Do not migrate databases merely for convenience.

If server-side functionality is missing, inspect the current framework and add only the minimum required backend endpoints.

## Server-side form handling
- For a Vercel-hosted Vite/React SPA, use appropriately configured Vercel Functions or the current external backend.
- For an existing Next.js application, use its existing Route Handlers/API routes.
- For another framework, follow its supported Vercel integration.
- Keep business operations server-side.
- Persist quotation/enquiry/order-request records in a durable database or existing CRM; do not rely only on browser state or console logs.
- Do not introduce a database without documenting provider, schema, connection and required credentials.
- If no persistent data provider is configured, clearly identify this as a production blocker. Do not claim requests are stored.

## API security
- Validate on the server even if client validation exists.
- Apply method checks and content-type checks.
- Enforce payload and field-size limits.
- Use strict CORS where relevant; prefer same-origin form endpoints.
- Protect authenticated/admin routes with real server-side authentication and authorisation.
- Never place private API keys in frontend code or public `VITE_` variables.
- Never expose database credentials or email secrets.
- Prevent injection, XSS, unsafe HTML rendering, SSRF, open redirects and mass assignment.
- Set suitable HTTP security headers and a carefully tested Content Security Policy where appropriate.
- Keep error responses generic to users and detailed enough in safe server logs.

## Spam and abuse protection
- Add rate limits to public form/API endpoints.
- Consider a lightweight honeypot and Cloudflare Turnstile where appropriate.
- If Turnstile is used, validate its token on the server using Siteverify. A client-side widget alone is not protection.
- Add duplicate-request handling.
- Log abuse signals without storing unnecessary personal information.
- Do not block legitimate users with overly aggressive rate limits.
- Keep CAPTCHA and rate-limit provider secrets server-side.

## Personal data
- Collect only information required for the business process.
- Add or verify a clear privacy notice near forms.
- Do not log full form bodies, authentication tokens, API keys or sensitive personal data.
- Define a reasonable retention/deletion approach with the business owner.
- Do not claim legal compliance without appropriate legal review.

---

## 6.0 GO-DADDY DOMAIN + VERCEL HOSTING ARCHITECTURE

The intended production arrangement is:

- **GoDaddy:** domain registrar. Keep domain registration, renewal, account security and (by default) authoritative DNS management here.
- **Vercel:** application hosting, deployment, CDN, project domain assignment, preview deployments and HTTPS certificate provisioning.
- **Email provider:** a separate service selected/configured by the owner. Do not assume that buying a domain at GoDaddy automatically creates or configures an email mailbox or transactional sending provider.

The domain name is not purchased yet or may not yet be attached. Use a placeholder such as `YOURDOMAIN.TLD` in documentation until the owner supplies the actual registered domain. Do not invent or hardcode a domain.

### A. Establish the correct authority before changing DNS

1. Inspect the domain's nameserver/authoritative DNS status once the domain exists.
2. If it uses GoDaddy nameservers, manage its DNS records in the GoDaddy account.
3. If its nameservers point somewhere else, manage DNS at that actual authoritative DNS provider. GoDaddy remains the registrar, but its DNS screen may not control the live zone.
4. Default to **keeping GoDaddy nameservers and managing only the required records there**. Do not move nameservers to Vercel unless the owner explicitly chooses that migration and every existing DNS record has been inventoried and is ready to be recreated.
5. Do not modify nameservers, DNSSEC, domain forwarding or registrar settings without explicit owner approval.

### B. Add both domain variants to Vercel

Once the actual domain has been purchased and the Vercel project is linked:

1. In the Vercel project, open Settings → Domains.
2. Add both the apex/root domain, `YOURDOMAIN.TLD`, and the `www` subdomain, `www.YOURDOMAIN.TLD`.
3. Inspect Vercel's displayed DNS instructions for this exact project and domain. Prefer the exact A/CNAME/TXT values displayed in the current Vercel dashboard over remembered or generic examples.
4. If Vercel requests a TXT record to verify ownership, add precisely that record at the authoritative DNS provider and verify it in Vercel.
5. Do not assume the same A record or CNAME target applies to every project, plan or domain. Never hardcode example DNS values from documentation into production without checking Vercel's current project-specific instructions.

### C. Configure DNS in GoDaddy

If GoDaddy nameservers are authoritative:

1. Sign in to GoDaddy → Domain Portfolio → select the domain → DNS.
2. Export, screenshot or otherwise record the existing DNS zone before editing.
3. Add/update only the exact website records Vercel requires. Typically, the root/apex hostname uses an A record and `www` uses a CNAME, but follow the current values Vercel displays for this project.
4. Add any Vercel ownership TXT record if required.
5. Check for conflicting records on the same web hostnames. Resolve only the specific conflicting website records after identifying them.
6. Verify the records in Vercel until the domain status is valid and the deployment is attached.
7. Check DNS resolution using appropriate tools (`dig`, `nslookup` or an independent DNS checker) for both the apex and `www` hostnames.
8. Recheck from more than one resolver/location when useful. DNS changes can take time to propagate; do not declare a failure solely because one resolver has stale cache, and do not claim propagation has completed without checking.

**Important DNS preservation rule:** Do not delete or overwrite existing MX, SPF, DKIM, DMARC, CAA, SRV, autodiscover, mail, email-provider verification, domain ownership verification or unrelated subdomain records while connecting the website. These records may support business email and other services.

Only change a record after identifying its purpose, recording its previous value and verifying that the replacement is required. If a record's purpose is unclear, do not touch it; flag it for owner review.

### D. Canonical hostname and redirects

1. Configure both `YOURDOMAIN.TLD` and `www.YOURDOMAIN.TLD` in the Vercel project.
2. Recommend `www.YOURDOMAIN.TLD` as the canonical hostname by default unless the owner selects the apex domain instead.
3. Set the non-primary hostname to redirect permanently to the selected canonical hostname using Vercel's domain redirect controls.
4. Confirm that HTTP redirects to HTTPS and that all host variants resolve to one canonical URL without redirect loops.
5. Use the canonical hostname consistently in canonical tags, sitemap, Open Graph metadata, structured data and email links.
6. Never use a temporary Vercel preview/deployment URL as the production canonical domain.
7. Do not configure a redirect that breaks API paths, asset paths, verification paths or any existing subdomain.

### E. HTTPS and certificate readiness

- Verify that Vercel has issued and attached a valid SSL/TLS certificate for both configured domain variants.
- Test HTTPS on the apex and `www` hostname.
- Test redirect behaviour from HTTP to HTTPS.
- Inspect browser certificate validity and response headers.
- If certificate issuance fails, inspect Vercel's domain status, DNS records, ownership verification and any applicable CAA records.
- Do not add, remove or change CAA records blindly. If a CAA change is required, determine the exact CA authorization from Vercel's current instructions and preserve other authorized certificate authorities needed by current services.
- Do not claim HTTPS is working merely because the domain appears in the Vercel dashboard; make an actual HTTPS request.

### F. Business email DNS must be protected

GoDaddy domain registration, website hosting on Vercel and business email are separate concerns.

Before changing DNS:
- establish whether the business uses GoDaddy Professional Email/Microsoft 365, Google Workspace or another email provider;
- identify the actual mailbox provider and transactional email provider;
- inventory current MX, SPF, DKIM, DMARC and any provider verification records;
- preserve them during the website connection;
- test inbound and outbound mail separately.

For email authentication:
- obtain the exact MX, SPF, DKIM and DMARC records from the chosen mail provider and sending provider;
- do not invent records;
- avoid publishing multiple conflicting SPF TXT records for the same hostname; merge authorized mechanisms into a single valid SPF policy according to provider guidance;
- do not overwrite a mailbox provider's MX records when adding website DNS;
- keep transactional email API credentials server-side in Vercel Environment Variables;
- verify sender-domain authentication before sending real customer acknowledgements.

If the owner has not selected a mailbox or transactional email provider, mark email configuration as **BLOCKED — EMAIL PROVIDER/DOMAIN AUTHENTICATION REQUIRED**. Do not assume GoDaddy domain purchase alone provides verified sending.

### G. GoDaddy account and domain safety

Once the domain is purchased:
- enable domain auto-renew if desired by the owner;
- enable GoDaddy account two-step verification;
- enable domain transfer lock/registration protection where available and appropriate;
- verify account recovery details and registrant contact email;
- retain access to renewal and DNS management;
- keep domain ownership in the business owner's control;
- do not ask the owner to share passwords, one-time codes, recovery codes or API secrets with the AI agent.

Do not purchase add-ons, email plans, SSL products, hosting packages or premium DNS without explicit owner approval. Vercel will normally provide HTTPS for a correctly connected custom domain; do not buy a separate certificate merely by assumption.

### H. Domain connection test matrix

Create a table for the actual registered domain once known:

| Test | Expected result |
|---|---|
| `https://YOURDOMAIN.TLD` | Loads or permanently redirects to chosen canonical hostname |
| `https://www.YOURDOMAIN.TLD` | Loads canonical site |
| `http://YOURDOMAIN.TLD` | Redirects to HTTPS canonical hostname |
| `http://www.YOURDOMAIN.TLD` | Redirects to HTTPS canonical hostname |
| Product nested URLs | Load directly after refresh |
| Contact and enquiry flows | Submit to the configured backend on the custom domain |
| API endpoints | Reach functions/backend, not the SPA HTML fallback |
| Email DNS | MX/SPF/DKIM/DMARC remain valid for the selected provider |
| SSL | Valid certificate on all active website hostnames |
| Canonical/SEO | Uses the chosen production hostname consistently |

Do not mark a row passing until it is tested against the actual domain.

### I. Required owner inputs for domain activation

If not already available, ask only for the missing items:
- exact GoDaddy-registered domain name;
- preferred canonical hostname (`www` or apex), with `www` as the default recommendation;
- confirmation of which email provider handles the business mailbox;
- confirmation of which provider sends transactional email;
- approval before DNS/name-server changes or production release.

Never request GoDaddy login credentials or ask the owner to expose them in a prompt. Provide clear copyable DNS instructions instead.

---

# 6. PHASE SIX — VERCEL DEPLOYMENT READINESS

The target hosting platform is **Vercel**. Inspect the actual framework before changing deployment configuration. Do not assume the project is Next.js or Vite.

## A. Framework and build configuration
Verify:
- correct Vercel Framework Preset;
- Root Directory;
- Install Command;
- Build Command;
- Output Directory;
- Node.js runtime/version;
- lockfile and package manager;
- build environment variables;
- correct static asset paths;
- serverless/API function locations and runtime;
- region choices where relevant to the data provider.

Use the framework's standard Vercel configuration where possible. Do not add unnecessary overrides.

For a Vite + React SPA:
- verify production build output, normally `dist`;
- verify direct browser navigation to every React Router route;
- if deep links return 404, configure the SPA fallback in `vercel.json`;
- ensure `/api/*` functions and static assets are not incorrectly rewritten to `index.html`;
- test `/products`, each product detail URL and every other nested route directly.

For Next.js:
- preserve Next.js routing and deployment conventions;
- do not add a blanket SPA rewrite;
- verify route handlers, image handling and server/client boundaries.

Do not blindly overwrite an existing `vercel.json`. Merge and validate settings carefully.

## B. Environment variables
Audit all environment variable references and create/update `.env.example` containing names and safe placeholders only.

Separate Local Development, Preview and Production environments.

For each required variable document:
- name;
- purpose;
- server-side or public;
- which environments require it;
- where to obtain it;
- whether it is sensitive.

Important:
- never commit `.env`, `.env.local` or real secrets;
- do not use `VITE_` or other public client prefixes for secrets;
- keep database, email, payment, CAPTCHA and CRM credentials server-side;
- configure variables in Vercel Project Settings for the correct environments;
- redeploy after environment variable changes;
- fail safely with a clear server-side configuration error if a required variable is missing.

Do not invent real API keys, database URLs, email credentials or domain records.

## C. Vercel routing and static assets
- Verify every public page route loads directly, not only after navigating from the homepage.
- Confirm image, font, favicon, manifest and other asset paths are case-sensitive and valid.
- Verify API routes are not captured by SPA rewrites.
- Check redirects and canonical URLs.
- Verify 404 handling.
- Check that preview deployment URLs do not leak into canonical metadata.
- Verify custom-domain URL handling after the domain is attached.

## D. Caching and security headers
- Cache immutable fingerprinted static assets appropriately.
- Do not cache personal form responses or private API responses publicly.
- Set suitable security headers, including a carefully tested Content Security Policy where feasible.
- Consider HSTS only for a confirmed HTTPS custom domain and suitable deployment.
- Avoid CSP rules that block required fonts, images, email provider endpoints, analytics or application scripts.
- Validate headers on the deployed preview, not just in source files.

## E. Preview and production process
Use Vercel's Local, Preview and Production environments correctly.

Recommended workflow:
1. Complete local/static analysis and test suite.
2. Push or deploy to a Preview deployment.
3. Run the full smoke/regression/business-flow test on the Preview URL.
4. Verify Preview environment variables and integrations.
5. Fix issues and deploy a fresh Preview.
6. Obtain explicit owner approval before production release.
7. Promote/deploy the tested version to Production.
8. Smoke-test the actual production domain.
9. Keep a rollback path to the last known-good deployment.

Do not deploy to production or alter DNS/custom domains without my explicit authorisation.

## F. Monitoring
- Check Vercel build logs.
- Check Vercel Function/runtime logs.
- Add structured request IDs and safe error logs.
- Avoid logging full personal form submissions or secrets.
- Where appropriate, enable Vercel Web Analytics and Speed Insights.
- Monitor 4xx/5xx errors and form submission failures.
- Provide a short post-deployment monitoring checklist.

---

# 7. PHASE SEVEN — CODE QUALITY AND TEST AUTOMATION

Improve code quality without unnecessary rewrites.

## Code quality
- Keep components focused and maintainable.
- Remove genuinely dead or duplicate code only after confirming it is unused.
- Fix React warnings, unhandled promise rejections and console errors.
- Avoid unsafe `any` types where TypeScript is already in use.
- Add types/schema validation at API boundaries.
- Handle loading, empty, success and failure states.
- Avoid exposing sensitive implementation details.
- Keep dependencies minimal and maintained.
- Commit the lockfile.
- Do not upgrade major dependencies without checking compatibility.

## Automated testing
Use existing test tools first. Add tests only when useful and compatible with the current stack.

Test build, typecheck, lint, validation utilities, API integration, end-to-end user journeys, route smoke tests and responsive layouts.

### Required end-to-end scenarios

**General navigation**
- every page opens;
- direct nested URL navigation works;
- browser back/forward works;
- header/footer links work;
- 404 route behaves correctly.

**Product catalogue**
- all four variants appear;
- filters work;
- each detail page opens;
- selected product is correctly passed into enquiry/quotation forms.

**Quotation**
- submit a valid RFQ using a test recipient and test product;
- verify record persistence;
- verify internal notification;
- verify customer acknowledgement;
- verify reference number;
- verify invalid data is rejected;
- verify duplicate submission handling;
- simulate email provider failure;
- simulate database failure;
- confirm UI status is truthful.

**General enquiry**
- valid enquiry persists;
- internal notification works;
- customer acknowledgement works;
- malformed email/phone is rejected;
- required field errors display clearly;
- retry and failure behaviour work.

**Order requests / checkout**
- verify the current order-request or checkout flow actually implemented;
- verify order identifiers and product quantities;
- verify no duplicate order on repeated click/retry;
- if payment exists, test only with provider sandbox/test mode and verify server-side payment/webhook handling;
- ensure a pending request is not called a confirmed order;
- verify cancellation/failure paths where supported.

**Communication channels**
- phone link target and international format;
- email `mailto:` destination and subject/body;
- transactional email delivery to a controlled test mailbox;
- WhatsApp URL/number if configured;
- social destinations if present.

**Security**
- server-side validation;
- rate limits;
- bot protection;
- safe error messages;
- no exposed API keys;
- no sensitive PII in logs;
- no unauthorized admin access;
- safe handling of malformed payloads and oversized requests.

Never perform destructive tests against production data. Never send real order/payment actions or messages to customers during QA. Use Preview, sandbox providers, test recipients and test data.

---

# 8. PHASE EIGHT — PERFORMANCE, SEO AND ACCESSIBILITY

## Performance
- test mobile and desktop;
- optimise image sizes and formats;
- avoid layout shifts;
- lazy-load below-the-fold images;
- preserve priority loading for the existing hero/LCP asset;
- minimise unnecessary JavaScript;
- avoid heavy client bundles and duplicate animation libraries;
- check Core Web Vitals.

Use these “good” Core Web Vitals thresholds as targets, not claimed results:
- LCP ≤ 2.5 seconds;
- INP ≤ 200 ms;
- CLS ≤ 0.1.

Only report actual measured scores if measurement was run.

## SEO and discoverability
- unique title and meta description for each route;
- valid canonical URL based on the real production domain;
- valid sitemap.xml;
- correct robots.txt;
- Open Graph and social sharing metadata;
- favicon and web manifest;
- semantic headings and internal links;
- accurate organisation/contact/product structured data only where facts are known;
- useful 404 page;
- no preview URL as production canonical;
- no `noindex` accidentally left on production.

## Accessibility
- keyboard navigation;
- visible focus states;
- semantic labels;
- form error associations;
- accessible accordions and mobile menu;
- sufficient contrast;
- image alt text;
- reduced-motion support;
- clear touch targets.

---

# 9. PHASE NINE — RELEASE GATES

Do not declare the website production-ready until the following gates pass or are explicitly marked blocked by missing owner credentials.

## Gate A — Build
- install from the committed lockfile;
- production build succeeds;
- typecheck/lint/test succeed where configured;
- no unresolved build warnings that indicate a real defect.

## Gate B — Functional
- routes, product pages, filters and controls work;
- quotation and enquiry paths pass end-to-end tests;
- order-request or checkout path is honestly represented and tested;
- phone/email/contact links point to verified destinations.

## Gate C — Backend and integrations
- durable data storage is configured and tested;
- email provider is configured and tested;
- notifications and acknowledgements are tested;
- failures are recoverable and visible;
- security protections are enabled.

If a required backend/database/email/CRM integration is not configured, mark it as **BLOCKED — OWNER CONFIGURATION REQUIRED**. Do not pretend it is working.

## Gate D — Vercel Preview
- correct framework/build settings;
- correct environment variables;
- direct route access;
- API functions work;
- static assets load;
- headers and HTTPS verified;
- forms work on Preview.

## Gate E — Production
Only after explicit owner approval:
- production environment variables are configured;
- domain and DNS are correct;
- email sending domain is verified;
- HTTPS is valid;
- final production build is deployed;
- production smoke tests pass;
- monitoring and rollback are ready.

---

# 10. REQUIRED DELIVERABLES

At the end, provide a final production-readiness report with these tables.

### A. Existing feature preservation
Feature | Original status | Final status | Test evidence

### B. Business workflow verification
Workflow | Data persisted | Internal email | Customer acknowledgement | Result

### C. Communication channel verification
Channel | Configured destination | Link/API check | Actual test | Result

### D. Vercel deployment readiness
Area | Configuration | Verification | Status

### E. Security and reliability
Control | Implemented? | Test result | Notes

### F. Remaining owner actions
List only actions that truly require my input, such as:
- verified business phone number;
- official business email and verified sending domain;
- DNS records for SPF/DKIM/DMARC;
- database/provider credentials;
- CRM/payment credentials if used;
- Vercel environment variables;
- exact GoDaddy-registered production domain name and selected canonical hostname;
- confirmation of the authoritative DNS provider/nameservers;
- confirmation of the business mailbox provider and transactional email sender;
- approval before DNS/name-server changes or production release;
- owner approval for production deployment.

Do not ask me to repeat information already present in the codebase or project configuration.

### G. Final release recommendation
Choose exactly one:
- READY FOR PRODUCTION
- READY AFTER OWNER CONFIGURATION
- NOT READY — BLOCKING ISSUES REMAIN

Explain the reason with evidence.

---

# FINAL INSTRUCTION

I want a high-end production website, not merely a website that looks complete.

Preserve the current approved design and all working features. Inspect first. Repair real bugs. Make quotation, enquiry and order workflows reliable. Verify real communication channels. Secure the backend. Configure Vercel correctly for the actual framework. Test the deployed Preview before production.

**Never fake a successful order, quote, email, phone test or deployment. Never expose secrets. Never deploy to production or change DNS without my explicit approval.**

Work methodically, make the actual changes in the current project, run the available tests, inspect the Vercel Preview where access exists, and report accurately what is tested, what works and what remains blocked.

---

## Official documentation references

Use the latest official documentation and verify current APIs/configuration before making changes.

### Vercel
- Production launch checklist: https://vercel.com/docs/production-checklist
- Vite on Vercel and SPA deep-link rewrites: https://vercel.com/docs/frameworks/frontend/vite
- Build configuration: https://vercel.com/docs/builds/configure-a-build
- Vercel environments: https://vercel.com/docs/deployments/environments
- Environment variables: https://vercel.com/docs/environment-variables
- Sensitive environment variables: https://vercel.com/docs/environment-variables/sensitive-environment-variables
- Rewrites: https://vercel.com/docs/routing/rewrites
- Project configuration / `vercel.json`: https://vercel.com/docs/project-configuration/vercel-json
- Runtime logs: https://vercel.com/docs/logs/runtime
- Speed Insights: https://vercel.com/docs/speed-insights
- Production rollback: https://vercel.com/docs/deployments/rollback-production-deployment
- Git-based Preview/Production deployments: https://vercel.com/docs/git


### GoDaddy registrar and DNS management
- GoDaddy Manage DNS records: https://www.godaddy.com/help/manage-dns-records-680
- GoDaddy add an A record: https://www.godaddy.com/en-in/help/add-an-a-record-19238
- GoDaddy add a CNAME record: https://www.godaddy.com/en/help/add-a-cname-record-19236
- GoDaddy add an MX record: https://www.godaddy.com/en-in/help/add-an-mx-record-19234

### Abuse protection and application security
- Upstash rate limiting for serverless applications: https://upstash.com/docs/redis/sdks/ratelimit-ts/overview
- Cloudflare Turnstile server-side validation: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/

### Implementation notes
- Vercel provides separate Local, Preview and Production environments. Configure secrets for the correct environment and redeploy after changes.
- Vite SPA deep links may need an SPA rewrite, but API/function routes must remain reachable. Do not blindly add a catch-all rewrite to an existing project.
- Vercel supports automatic Preview deployments and production deployments from the configured production branch; use Preview for QA and a tested rollback plan for release.
- Rate limiting is appropriate for serverless form endpoints; bot-challenge tokens must be validated server-side.
- Runtime logs are useful for debugging, but do not log full customer form bodies or secrets.
- Performance monitoring should use actual measurements, not estimated claims.


### GoDaddy + Vercel implementation notes
- GoDaddy DNS changes are managed in GoDaddy only when GoDaddy nameservers are authoritative. If nameservers point elsewhere, make DNS edits at the active DNS provider.
- Vercel's current custom-domain guide instructs the project owner to add the domain to the Vercel project, inspect the exact required DNS records, configure them at the external provider, re-verify the domain and check SSL certificate issuance.
- GoDaddy's DNS documentation distinguishes A, CNAME, MX and TXT/SPF records. Do not treat all records as website records.
- GoDaddy warns that changing or deleting MX records can interrupt existing email services. Preserve email records when adding Vercel website records.
- Do not change nameservers as an unnecessary shortcut. If a nameserver migration is explicitly selected, first replicate all required DNS records at the destination DNS provider and verify mail, subdomains and domain-validation records before switching.
- Use Vercel's dashboard-provided domain-specific A/CNAME/TXT instructions, not generic example values copied from articles.
