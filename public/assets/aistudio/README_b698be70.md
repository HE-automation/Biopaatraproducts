# BioPaatra Products — Complete Website (below-hero build)

This is a multi-page React + Tailwind website for BioPaatra Products. It intentionally **does not include the cinematic hero section**. Mount the home page immediately below the already completed hero from your reference.

## Pages included
- `/` — Home content beginning with the product collection
- `/products` — Product catalogue with category filters and capacity sorting
- `/products/round-bowl-500`
- `/products/round-bowl-750`
- `/products/rectangle-500`
- `/products/rectangle-750`
- `/solutions` — Restaurants & cafés, cloud kitchens & delivery, caterers & events
- `/sustainability` — Evidence-led sustainability approach
- `/about` — Brand story and values
- `/faq` — Expandable FAQs
- `/contact` — Enquiry form with mailto fallback
- Custom 404 route

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Google AI Studio
Open `GOOGLE-AI-STUDIO-MASTER-PROMPT.md` and paste its contents into Google AI Studio along with the visual reference image. It explicitly instructs the builder to preserve your existing hero and start below it.

## Important launch checklist
1. Replace `hello@biopaatra.com` with the verified enquiry email in `src/main.jsx` and `GOOGLE-AI-STUDIO-MASTER-PROMPT.md`.
2. Add official phone, registered office/manufacturing address and social URLs.
3. Replace the current shared catalogue product photos with individual high-resolution photographs for each SKU when available.
4. Confirm current product specifications, material composition, food-contact compliance, end-of-life claims and certifications before publishing.
5. Connect the contact form to a real backend, CRM or form service if server-side submission is required. The current form uses a mailto fallback.
6. Configure SPA route fallback on your hosting provider for direct route access.

## Product data currently represented
- Round Bowl — 500 ML — with lid
- Round Bowl — 750 ML — with lid
- Rectangular Container — 500 ML — with lid
- Rectangular Container — 750 ML — with lid

Unknown technical specifications and environmental claims are intentionally not fabricated.
