# Google AI Studio — Master Build Prompt for BioPaatra Products

Build a complete, responsive, multi-page corporate website for **BioPaatra Products** using React, Tailwind CSS and modern frontend practices.

## Critical instruction: preserve the existing hero
The cinematic sunset-field hero section already exists and is supplied separately as the second reference image. **Do not recreate, replace, redesign, duplicate or include that hero section in the new pages.** Treat it as an existing section immediately above the website content. The new website must begin directly below it, at the product/collection introduction. Do not add a second hero, oversized opening banner or another full-screen intro.

The reference image is a visual guide for the visual system and the product section below the hero:
- warm ivory / cream page background
- forest-green accents and near-black typography
- premium editorial layout with generous whitespace
- refined sans-serif headings paired with restrained serif italics
- rounded product image cards and subtle natural shadows
- botanical accents and understated line icons
- simple, purposeful motion and hover states
- high-end sustainable packaging brand aesthetic

## Brand
- Brand name: BioPaatra Products
- Tagline: “Packaging a greener tomorrow.”
- Brand personality: modern, premium, thoughtful, nature-led, practical and credible.
- Palette: warm ivory `#F4F1E8`, cream `#E9E7DC`, forest `#294B37`, charcoal `#20231D`, muted sage `#71836A`, natural clay `#D8C8AE`.
- Typography: Manrope or similar for headings, DM Sans or similar for body copy, Playfair Display or similar for restrained editorial italics.
- Logo: use the provided BioPaatra logo/monogram asset if supplied. If unavailable, create a restrained text-based BP monogram; do not invent a new tree-in-circle mark.

## Existing assets and product truth
Use the actual uploaded product photos as product references. The current product range has exactly four variants:
1. Round Bowl — 500 ML — with lid
2. Round Bowl — 750 ML — with lid
3. Rectangular Container — 500 ML — with lid
4. Rectangular Container — 750 ML — with lid

Use these exact names and capacities. Do not invent dimensions, weights, material composition, temperature tolerance, microwave/freezer suitability, certifications, compostability, biodegradation time, food-contact approvals, pricing, MOQ, lead times or environmental impact statistics. If such information is needed, label it “Request the current product specification” or “To be confirmed by BioPaatra”. Do not use invented customer testimonials, client logos, business counts, or performance metrics.

## Information architecture and pages
Create these pages with working routes and shared navigation/footer:

### 1. Home — content begins below the existing hero
The first visible section after the supplied hero must be:
- section label: “Our Products”
- headline: “Thoughtfully designed for everyday use.”
- concise introduction to the four formats
- filter controls: All / Round bowls / Rectangular
- four product cards, each with photo, name, capacity, “with lid”, concise description and product detail link
After products include:
- brand/approach statement
- principles: material transparency, food-first thinking, useful formats, considered future
- solutions preview for restaurants & cafés, cloud kitchens & delivery, caterers & events
- CTA to product enquiry
Do not add any new hero section above the product collection.

### 2. Products / Catalogue
- all four product variants in a clean responsive grid
- category filters
- optional capacity sort
- product detail CTA
- “Request product details” / “Request catalogue” CTA
- do not show made-up prices or stock status

### 3. Product detail pages
Create a detail route for each of the four SKUs:
- Round Bowl 500 ML
- Round Bowl 750 ML
- Rectangular Container 500 ML
- Rectangular Container 750 ML
Each detail page includes product image, exact name and capacity, lid included, concise use-case-neutral description, product reference/SKU placeholder, a specification table with only known facts, and a prominent enquiry CTA.
For unknown data show “Contact us for current specifications”; never fabricate.

### 4. Solutions
Create clear sections for:
- Restaurants & cafés
- Cloud kitchens & delivery
- Caterers & events
For each, explain possible packaging workflows without claiming tested performance. Link relevant product formats.

### 5. Sustainability
Create a credible sustainability page focused on:
- material transparency
- product suitability and practical design
- end-of-life clarity
- evidence-based environmental claims
Explicitly avoid unverified “100% biodegradable”, “compostable”, “plastic-free”, “carbon neutral”, food-safe certification, or quantified impact claims. Provide a CTA to request current product documentation.

### 6. About
- brand philosophy
- “Packaging a greener tomorrow” brand narrative
- values: consideration, clarity, practicality
- do not invent founding year, founder story, factory capacity, locations, awards or customer portfolio.

### 7. FAQs / Support
Include useful FAQ accordion:
- current product formats
- bulk enquiries
- samples
- product specifications
- material composition
- custom branding only if confirmed; otherwise say contact the team to check availability
Use honest, qualified answers.

### 8. Contact / Enquiry
Build a working enquiry form with:
- name, company, email, phone
- enquiry type
- product format
- estimated quantity
- delivery city/location
- message
Add validation and a clear submit state. If no backend integration is available, use a mailto fallback and clearly state that the email destination must be replaced with the verified BioPaatra address. Do not claim the form submits to a server.

## Global navigation
Use a refined compact header for all routes:
- Platform / Home
- Products
- Solutions
- Sustainability
- Company / About
- Support / FAQ
- Get Started / Contact
Make mobile navigation accessible and functional. Add a consistent footer with product, company, support and contact links.

## Functional requirements
- React Router routes must work on direct URL load where supported.
- Responsive from mobile to wide desktop.
- Reusable components for header, footer, product cards, section labels, CTA buttons and page intros.
- Functional product filters and FAQ accordion.
- Functional product detail links.
- Accessible labels, keyboard focus states, semantic headings, alt text and sufficient contrast.
- Subtle reveal-on-scroll and hover animations; respect `prefers-reduced-motion`.
- No fake loading states, dead buttons or placeholder links.
- SEO title and description for each route if feasible.
- Organize assets in `/public/images` and use local asset paths.

## Visual composition
The product collection section should resemble the product region in the supplied reference: a large editorial heading on the left, product cards in a horizontal desktop grid on the right or below, with warm natural product photography. Continue the same visual language across the remaining pages, varying layouts so the site does not feel like repeated identical templates.

## Delivery
Return a complete runnable React + Tailwind project with:
- package.json
- Vite configuration
- all React source files
- CSS / Tailwind configuration
- all supplied product assets copied into the project
- README with setup and build commands
Do not include the already completed cinematic hero section in the generated site. The generated site will be mounted immediately below that existing hero.
