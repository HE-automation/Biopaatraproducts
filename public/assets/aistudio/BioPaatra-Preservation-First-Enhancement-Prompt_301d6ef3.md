# BIOPAATRA PRODUCTS — SAFE IN-PLACE WEBSITE ENHANCEMENT PROMPT
## Preserve the complete existing website. Improve it on top of what already works.

You are a senior product designer, digital art director, UX/UI specialist, editorial illustrator and React engineer.

I ALREADY HAVE A WORKING, GOOD-QUALITY WEBSITE. I do not want a redesign, rebuild, replacement, simplification or a new website.

I want you to **enhance the existing website incrementally**, improving its visual refinement, illustration, depth, presentation and user experience while retaining every existing feature and all current behaviour.

This is a preservation-first enhancement task.

---

# 1. ABSOLUTE RULE: DO NOT REMOVE OR REPLACE EXISTING WORK

Treat the current website as the approved baseline.

**Preserve all existing features, content, structure and functionality unless I explicitly ask you to change something.**

This includes, without limitation:

- All existing pages and page sections.
- Every route and nested route.
- Existing navigation and footer.
- Existing product catalogue and all four product variants.
- Existing product photographs and image assets.
- Existing product detail pages and specifications.
- Existing filters, tabs, carousels, accordions and interactive controls.
- Existing contact forms, validation and submission behaviour.
- Existing buttons, links, calls to action and their destinations.
- Existing responsive layouts and mobile navigation.
- Existing animation and hover behaviour that already works.
- Existing SEO metadata, analytics, integrations and business logic, if present.
- Existing text and brand messaging.
- Existing React architecture, routing and dependencies, wherever practical.

Do not delete a section because you think a new design looks cleaner. Do not replace a working feature with a static visual. Do not turn functional React components into screenshots or decorative mockups.

Do not silently rename routes, change URL patterns, remove content, change form field names, alter product data or replace business logic.

**Your task is additive and incremental: improve the existing implementation on top of the current one.**

---

# 2. PRESERVE THE EXISTING HERO EXACTLY

The current cinematic sunset-field hero is already designed and approved.

- Do not redesign, replace, regenerate, crop, restyle, duplicate, remove or animate over it.
- Preserve its existing typography, imagery, layout, metrics, navigation, buttons and responsive behaviour.
- Do not add another hero, splash screen, full-screen intro or duplicate navigation.
- All homepage enhancements must start immediately below the current hero section.
- If you need to improve the transition from the hero to the next section, do so only at the boundary below it. Do not alter the hero itself.

---

# 3. REQUIRED WORKFLOW — AUDIT BEFORE EDITING

Do not begin by rewriting the application.

### Phase A — Inspect and document
First inspect:
- project structure;
- package.json and current dependencies;
- all routes and page components;
- all shared components;
- all existing interactions and state;
- all product and content data;
- current image, illustration and font assets;
- responsive breakpoints and CSS;
- any APIs, form handlers, tracking or integrations;
- existing animation libraries and animation code.

Create an internal feature inventory of the existing website. Record each page, component, interaction and function that must be preserved.

### Phase B — Establish a safe baseline
Before changing code:
- preserve the current working implementation;
- avoid destructive file replacement;
- identify the smallest set of files that need enhancement;
- retain existing components when they are already suitable;
- avoid adding duplicate libraries or duplicate animation systems;
- identify any feature whose behaviour is unclear and preserve it rather than guessing.

If version control is available, create a checkpoint/branch before editing. If it is not available, avoid overwriting original files unnecessarily and keep changes localised.

### Phase C — Implement incremental improvements
Enhance the current design through additional styling, reusable illustration assets, refined components, subtle animations and better visual hierarchy.

Do not rebuild the architecture unless a specific existing limitation makes it necessary. If a structural change is essential, preserve the old behaviour exactly and explain the reason.

### Phase D — Regression test
After every meaningful change, verify that the original feature still works. Do not wait until the very end to discover that navigation, product filters or forms have broken.

### Phase E — Report changes
At completion, provide:
- what was visually enhanced;
- which new assets/components were added;
- which existing files/features were touched;
- confirmation of the existing features tested;
- any issue that could not be verified.

Do not claim a feature was preserved or tested unless you actually checked it.

---

# 4. WHAT TO ENHANCE — WITHOUT REPLACING EXISTING CONTENT

The desired visual direction is a premium **Botanical Editorial Atelier**: refined editorial design with custom naturalist illustrations, material-inspired artwork, accurate product silhouettes and carefully considered page layouts.

Keep the existing BioPaatra identity:
- Warm ivory `#F4F1E8`
- Soft cream `#E9E7DC`
- Forest green `#294B37`
- Charcoal `#20231D`
- Muted sage `#71836A`
- Natural clay `#D8C8AE`
- Existing typography and logo should remain unless there is a clearly justified refinement that does not damage recognition.

The goal is not to change the brand. It is to make the existing brand presentation feel more complete, considered and premium.

## A. Add a consistent illustration layer

Create new original illustrations that complement existing content:

1. Botanical line illustrations: leaves, stems, veins, branches, roots, seed forms and agricultural plants.
2. Fibre-inspired abstract artwork: flowing strands, interwoven lines, organic contours and subtle paper/pulp-inspired textures.
3. Product silhouettes: restrained outline drawings of the existing round bowls, rectangular containers and lids, based only on the real reference photos.
4. Editorial spot illustrations: small visual scenes or diagrams that help explain content.
5. Micro illustrations: fine markers, small icons, annotated lines and decorative section details.

Illustrations must complement—not obscure or replace—existing text, real product images, cards, diagrams or controls.

Maintain one consistent visual language: line weight, stroke caps, colours, texture and illustration density.

Use SVG or lightweight assets where practical. Do not use unrelated stock-vector styles on different pages.

## B. Enhance the existing page layouts

Do not discard or replace current page sections. Improve the sections already present.

For each existing section, consider whether it would benefit from:
- a subtle botanical edge illustration;
- a small editorial annotation;
- an additional explanatory diagram;
- more refined spacing and typography;
- more intentional image framing;
- a better balance of text and imagery;
- a delicate section divider;
- a restrained background texture;
- a refined hover/focus state;
- a clearer hierarchy for existing information.

Only add a new section when it genuinely improves the page's content or customer journey. Do not add generic filler.

## C. Homepage — below existing hero

Keep the existing below-hero product collection and all current content.

Enhance it with:
- refined editorial hierarchy;
- botanical detail around the edges;
- consistent product-image frames;
- small shape illustrations;
- improved product captions and capacity labels;
- richer brand/approach visuals;
- custom line icons for existing principles;
- better composition for existing solution cards and CTAs.

Keep all four existing products:
- Round Bowl — 500 ML — with lid.
- Round Bowl — 750 ML — with lid.
- Rectangular Container — 500 ML — with lid.
- Rectangular Container — 750 ML — with lid.

Do not change product names, images or capacities.

## D. Product catalogue and details

Preserve all catalogue functionality and all individual product routes.

Enhance presentation with:
- fine product outline illustrations;
- editorial labels and captions;
- refined product image frames;
- clearer visual comparison of shape and capacity;
- subtle annotation details;
- more refined specification table styling;
- better related-product presentation.

Do not invent measurements, material layers, lid mechanisms, dimensions or performance details.

## E. Solutions pages

Keep all current industry sections and their content. Enhance them with contextual editorial photography, original line illustrations, workflow diagrams and more considered section compositions.

Do not remove any existing industry or application.

## F. Sustainability page

Keep all current sections and messages. Add more sophisticated botanical and material-inspired illustration, a conceptual lifecycle/decision diagram and evidence-led content hierarchy.

Clearly distinguish conceptual illustration from verified product or supply-chain facts.

Do not introduce unsupported claims such as “100% biodegradable”, “compostable”, “plastic-free”, “carbon neutral”, certified or quantified environmental impacts unless confirmed by current product-specific documentation.

## G. About page

Preserve existing company copy, story, values and content. Improve visual storytelling with editorial artwork, botanical illustration, refined image composition and well-structured content blocks.

Do not invent founding dates, founders, facilities, history or awards.

## H. FAQ and support

Preserve every existing question, answer, category, search control and accordion behaviour.

Improve styling, illustration accents, spacing, hover/focus states and accordion transitions without changing the underlying content or state behaviour.

## I. Contact and enquiry pages

Preserve the complete existing form:
- all fields;
- validation;
- field names;
- submission destination/handler;
- confirmation/error handling;
- consent language, if present.

Improve visual styling, focus states, field grouping and form layout. Never replace a functioning submission flow with a mock form or mailto fallback.

---

# 5. MOTION AND INTERACTION — ADD ONLY WHERE IT IMPROVES THE CURRENT EXPERIENCE

Retain existing animations that already work.

Add only complementary effects:
- gentle SVG line drawing;
- small botanical reveal;
- subtle image mask reveal;
- low-distance scroll reveal;
- restrained card image zoom;
- refined arrow movement;
- elegant filter indicator transition;
- polished accordion open/close;
- improved focus and active states.

Avoid excessive parallax, constant loops, large 3D rotations, scroll hijacking, heavy blur and animations that delay content.

Use the existing animation library if one is already installed. Do not add another library just for the sake of it.

If no animation library is present and one is genuinely required, use a lightweight and well-supported option. Avoid two libraries animating the same element.

Respect `prefers-reduced-motion`. Keep all content visible if animation is disabled or fails.

---

# 6. RESPONSIVE ENHANCEMENT

Preserve the current responsive behaviour and improve it without removing features.

Test:
- 1440px desktop;
- 1280px laptop;
- 768px tablet;
- 390px mobile;
- 360px mobile.

On mobile:
- keep every current navigation destination;
- preserve all filters, forms and product details;
- simplify illustrations rather than removing essential content;
- avoid horizontal overflow;
- maintain readable type and touch-friendly controls;
- do not rely on hover for information.

---

# 7. PERFORMANCE AND ACCESSIBILITY

- Prefer transform and opacity for motion.
- Preserve image dimensions to avoid layout shift.
- Lazy-load below-the-fold assets.
- Keep the existing above-the-fold/hero loading strategy intact.
- Use lightweight SVG illustration assets.
- Avoid huge filters and expensive effects.
- Maintain semantic headings and accessible labels.
- Keep keyboard focus indicators visible.
- Ensure menus, filters and accordions work with keyboard and touch.
- Ensure decorative illustrations do not intercept pointer events.
- Respect reduced-motion settings.
- Do not claim performance or accessibility scores without measurements.

---

# 8. NON-REGRESSION TEST CHECKLIST

Before declaring completion, test all of the following against the original baseline:

- [ ] Existing hero is visually and functionally unchanged.
- [ ] Home page starts immediately below the existing hero.
- [ ] Every original page still exists.
- [ ] Every route and nested route works.
- [ ] Every navigation link still works.
- [ ] Footer links still work.
- [ ] All four product variants are still present.
- [ ] Original product images are still used.
- [ ] Product filters still work.
- [ ] Product detail navigation still works.
- [ ] All original page sections and copy remain.
- [ ] Existing carousels, tabs and accordions still work.
- [ ] FAQ questions and answers are preserved.
- [ ] Contact form fields and submission behaviour are preserved.
- [ ] Validation and confirmation/error states still work.
- [ ] Existing integrations and analytics remain intact, if present.
- [ ] Mobile menu and responsive layouts work.
- [ ] Browser back/forward and direct route loading work.
- [ ] Keyboard navigation and reduced-motion support work.
- [ ] No broken assets, console errors or horizontal overflow.
- [ ] Production build succeeds.

If a test fails, fix the regression before adding more visual effects.

---

# 9. FINAL INSTRUCTION

I already like my website. I am not asking you to replace it with your own interpretation.

I want you to act like a senior design team working on an already-approved product: preserve the foundation, respect the existing work, and raise the quality through careful additions.

**Do not rebuild. Do not simplify. Do not remove. Do not replace working features.**

Inspect first, make small controlled changes, add custom illustrations and visual refinements, test every existing function, and improve the current website on top of what is already there.

The final result should feel like the same BioPaatra website—only more refined, more illustrated, more complete and more premium.
