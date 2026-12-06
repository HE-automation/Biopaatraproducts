import roundBowl500Img from '../assets/images/product_round_bowl_500ml_1796146451996.jpg';
import roundBowl750Img from '../assets/images/product_round_bowl_750ml_1796146453215.jpg';
import rectangle500Img from '../assets/images/product_rectangle_500ml_1796146453504.jpg';
import rectangle750Img from '../assets/images/product_rectangle_750ml_1796146454732.jpg';
import editorialTableImg from '../assets/images/editorial_packaging_table_1796146456680.jpg';
import heroProductsImg from '../assets/images/hero_products_catalogue_1796471182758.jpg';
import heroSolutionsImg from '../assets/images/hero_solutions_hospitality_1796471185975.jpg';
import heroSustainabilityImg from '../assets/images/hero_sustainability_botanical_1796471183965.jpg';
import heroAboutImg from '../assets/images/hero_about_craft_1796471185708.jpg';
import heroSupportImg from '../assets/images/hero_support_atelier_1796471186134.jpg';
import menuFitRound500Img from '../assets/images/menu_fit_round_500_1796472338849.jpg';
import menuFitRound750Img from '../assets/images/menu_fit_round_750_1796472341764.jpg';
import menuFitRect500Img from '../assets/images/menu_fit_rect_500_1796472343147.jpg';
import menuFitRect750Img from '../assets/images/menu_fit_rect_750_1796472343271.jpg';
import approachMaterialImg from '../assets/images/approach_material_transparency_1796554523150.jpg';
import approachFoodFirstImg from '../assets/images/approach_food_first_1796554524579.jpg';
import approachUsefulFormatsImg from '../assets/images/approach_useful_formats_1796554526033.jpg';
import approachConsideredFutureImg from '../assets/images/approach_considered_future_1796554527521.jpg';
import { ALLOWED_ENQUIRY_TYPES } from '../lib/enquirySchema';

export type ProductCategory = 'round' | 'rectangular';

export interface ProductSpecRow {
  label: string;
  value: string;
  isUnconfirmed?: boolean;
}

export interface ProductItem {
  slug: string;
  skuPlaceholder: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  categoryLabel: string;
  capacityMl: 500 | 750;
  capacityLabel: string;
  lidIncluded: string;
  image: string;
  imageAlt: string;
  summary: string;
  detailIntro: string;
  considerations: string[];
  specs: ProductSpecRow[];
}

export const SITE_BRAND = {
  name: 'BioPaatra Products',
  tagline: 'Packaging a greener tomorrow.',
  logoPath: '/assets/aistudio/image_b2b4ffb5.png',
  email: 'biopaatraproducts@gmail.com',
  phoneDisplay: '+91 97724 44014',
  phoneHref: 'tel:+919772444014',
  phoneHours: '9:00 AM – 8:00 PM · Monday to Sunday',
  editorialTableImage: editorialTableImg,
  editorialTableAlt:
    'Round bowls and rectangular food containers with matching lids neatly stacked on a warm travertine counter',
};

export const PAGE_HEROES = {
  products: {
    image: heroProductsImg,
    alt: 'BioPaatra round bowls and rectangular lidded food containers arranged across a sunlit travertine table',
  },
  solutions: {
    image: heroSolutionsImg,
    alt: 'Sunlit restaurant and café counter with stacked natural lidded takeaway bowls and rectangular meal containers',
  },
  sustainability: {
    image: heroSustainabilityImg,
    alt: 'Sun-drenched golden agricultural grain stalks and forest-green foliage in early morning light',
  },
  about: {
    image: heroAboutImg,
    alt: 'Minimalist design studio table displaying BioPaatra lidded containers alongside natural linen, stone samples, and eucalyptus',
  },
  support: {
    image: heroSupportImg,
    alt: 'Sunlit studio consultation desk with a sample tray of BioPaatra bowls and containers beside an open notebook and ceramic cup',
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'round-bowl-500',
    skuPlaceholder: 'BP-RB-500 (Reference placeholder)',
    name: 'Round Bowl — 500 ML',
    shortName: 'Round Bowl',
    category: 'round',
    categoryLabel: 'Round bowls',
    capacityMl: 500,
    capacityLabel: '500 ML',
    lidIncluded: 'With lid',
    image: roundBowl500Img,
    imageAlt: 'BioPaatra Products 500 ML round food bowl with matching lid on warm natural linen',
    summary:
      'A compact 500 ML round bowl supplied with a matching lid, suited to single portions, sides, and everyday counter service.',
    detailIntro:
      'Designed as a straightforward 500 ML circular format with an included lid. Its balanced proportions make it easy to integrate across menus where smaller individual servings or side accompaniments are packed separately.',
    considerations: [
      'Compact 500 ML nominal capacity paired with a fitted lid',
      'Clean, unembellished circular silhouette for consistent presentation',
      'Suitable to evaluate alongside the 750 ML round bowl for tiered portioning',
    ],
    specs: [
      { label: 'Product Format', value: 'Round Bowl' },
      { label: 'Nominal Capacity', value: '500 ML' },
      { label: 'Lid Inclusion', value: 'Supplied with matching lid' },
      { label: 'Product Reference', value: 'BP-RB-500 (Placeholder — confirm on order)' },
      { label: 'Dimensions & Unit Weight', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Material Composition', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Temperature & Appliance Suitability', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'Food-Contact & Compliance Documentation', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'End-of-Life & Disposal Guidance', value: 'Request the current product specification', isUnconfirmed: true },
      { label: 'Case Pack, MOQ & Lead Time', value: 'Contact us for current specifications', isUnconfirmed: true },
    ],
  },
  {
    slug: 'round-bowl-750',
    skuPlaceholder: 'BP-RB-750 (Reference placeholder)',
    name: 'Round Bowl — 750 ML',
    shortName: 'Round Bowl',
    category: 'round',
    categoryLabel: 'Round bowls',
    capacityMl: 750,
    capacityLabel: '750 ML',
    lidIncluded: 'With lid',
    image: roundBowl750Img,
    imageAlt: 'BioPaatra Products 750 ML round food bowl with fitted lid on pale travertine stone',
    summary:
      'A deeper 750 ML round bowl supplied with a matching lid, offering generous capacity for full single-bowl meals and composed dishes.',
    detailIntro:
      'The larger circular format in the current BioPaatra range, pairing a 750 ML nominal capacity with a matching lid. Intended for kitchens seeking a single bowl format for fuller portions without changing visual language.',
    considerations: [
      'Generous 750 ML nominal capacity supplied with a matching lid',
      'Pairs naturally with the 500 ML round bowl to streamline small/large menu sizing',
      'Neutral matte presentation suited to dine-out, takeaway, and catered spreads',
    ],
    specs: [
      { label: 'Product Format', value: 'Round Bowl' },
      { label: 'Nominal Capacity', value: '750 ML' },
      { label: 'Lid Inclusion', value: 'Supplied with matching lid' },
      { label: 'Product Reference', value: 'BP-RB-750 (Placeholder — confirm on order)' },
      { label: 'Dimensions & Unit Weight', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Material Composition', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Temperature & Appliance Suitability', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'Food-Contact & Compliance Documentation', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'End-of-Life & Disposal Guidance', value: 'Request the current product specification', isUnconfirmed: true },
      { label: 'Case Pack, MOQ & Lead Time', value: 'Contact us for current specifications', isUnconfirmed: true },
    ],
  },
  {
    slug: 'rectangle-500',
    skuPlaceholder: 'BP-RC-500 (Reference placeholder)',
    name: 'Rectangular Container — 500 ML',
    shortName: 'Rectangular Container',
    category: 'rectangular',
    categoryLabel: 'Rectangular',
    capacityMl: 500,
    capacityLabel: '500 ML',
    lidIncluded: 'With lid',
    image: rectangle500Img,
    imageAlt: 'BioPaatra Products 500 ML rectangular container with matching lid angled behind it',
    summary:
      'A structured 500 ML rectangular container supplied with a matching lid, designed for tidy packing in takeaway bags and prep shelves.',
    detailIntro:
      'Our compact 500 ML rectangular format comes complete with its matching lid. Its straight-edged footprint is practical for kitchens organising standard portions, accompaniments, or compact takeaway sets.',
    considerations: [
      'Compact 500 ML nominal capacity supplied with a matching lid',
      'Rectangular footprint sits neatly inside standard delivery and takeaway bags',
      'Consistent form factor alongside the 750 ML rectangular container',
    ],
    specs: [
      { label: 'Product Format', value: 'Rectangular Container' },
      { label: 'Nominal Capacity', value: '500 ML' },
      { label: 'Lid Inclusion', value: 'Supplied with matching lid' },
      { label: 'Product Reference', value: 'BP-RC-500 (Placeholder — confirm on order)' },
      { label: 'Dimensions & Unit Weight', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Material Composition', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Temperature & Appliance Suitability', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'Food-Contact & Compliance Documentation', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'End-of-Life & Disposal Guidance', value: 'Request the current product specification', isUnconfirmed: true },
      { label: 'Case Pack, MOQ & Lead Time', value: 'Contact us for current specifications', isUnconfirmed: true },
    ],
  },
  {
    slug: 'rectangle-750',
    skuPlaceholder: 'BP-RC-750 (Reference placeholder)',
    name: 'Rectangular Container — 750 ML',
    shortName: 'Rectangular Container',
    category: 'rectangular',
    categoryLabel: 'Rectangular',
    capacityMl: 750,
    capacityLabel: '750 ML',
    lidIncluded: 'With lid',
    image: rectangle750Img,
    imageAlt: 'BioPaatra Products 750 ML rectangular container beside its matching lid on travertine',
    summary:
      'A spacious 750 ML rectangular container supplied with a matching lid, built for main-course portions and organised multi-item packing.',
    detailIntro:
      'The largest rectangular format currently offered by BioPaatra, pairing a 750 ML nominal capacity with a matching lid. Well suited to kitchens evaluating a unified rectangular system for fuller main dishes.',
    considerations: [
      'Spacious 750 ML nominal capacity supplied with a matching lid',
      'Structured rectangular geometry supports orderly staging on pass counters',
      'Complements the 500 ML rectangular format for two-tier menu planning',
    ],
    specs: [
      { label: 'Product Format', value: 'Rectangular Container' },
      { label: 'Nominal Capacity', value: '750 ML' },
      { label: 'Lid Inclusion', value: 'Supplied with matching lid' },
      { label: 'Product Reference', value: 'BP-RC-750 (Placeholder — confirm on order)' },
      { label: 'Dimensions & Unit Weight', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Material Composition', value: 'Contact us for current specifications', isUnconfirmed: true },
      { label: 'Temperature & Appliance Suitability', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'Food-Contact & Compliance Documentation', value: 'To be confirmed by BioPaatra', isUnconfirmed: true },
      { label: 'End-of-Life & Disposal Guidance', value: 'Request the current product specification', isUnconfirmed: true },
      { label: 'Case Pack, MOQ & Lead Time', value: 'Contact us for current specifications', isUnconfirmed: true },
    ],
  },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Material transparency',
    description:
      'We share verifiable product documentation upon request rather than relying on broad marketing labels. Buyers should know exactly what they are putting into service.',
    image: approachMaterialImg,
    imageAlt:
      'Natural warm-ivory matte food bowl beside folded cotton documentation sheets, botanical fibers, and a brass scale on travertine',
    imageCaption:
      '01 · Verifiable product specifications and material records shared directly upon enquiry.',
  },
  {
    number: '02',
    title: 'Food-first thinking',
    description:
      'Packaging exists to serve the meal without visual noise. Calm neutral surfaces and fitted lids keep the focus on the food from kitchen pass to table.',
    image: approachFoodFirstImg,
    imageAlt:
      'Freshly plated roasted vegetables, grains, and greens served in a calm neutral matte round bowl beside its matching lid on sunlit stone',
    imageCaption:
      '02 · Understated matte surfaces and fitted lids keep attention squarely on the dish.',
  },
  {
    number: '03',
    title: 'Useful formats',
    description:
      'Four practical capacities—500 ML and 750 ML across round and rectangular silhouettes—help hospitality teams reduce SKU clutter and simplify stock planning.',
    image: approachUsefulFormatsImg,
    imageAlt:
      'All four lidded BioPaatra formats—500 ML and 750 ML round bowls and rectangular containers—arranged neatly on a sunlit stone counter',
    imageCaption:
      '03 · Four practical lidded formats—500 ML and 750 ML across round and rectangular silhouettes.',
  },
  {
    number: '04',
    title: 'Considered future',
    description:
      'Moving toward more responsible packaging is an ongoing operational discipline. We prefer steady, honest progress backed by current product specifications.',
    image: approachConsideredFutureImg,
    imageAlt:
      'Warm-ivory matte lidded food vessel resting on travertine stone framed by golden harvested grain stalks and deep green foliage in morning light',
    imageCaption:
      '04 · Steady, honest packaging progress grounded in verifiable current specifications.',
  },
];

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  workflowPoints: string[];
  recommendedSlugs: string[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'restaurants-cafes',
    title: 'Restaurants & cafés',
    subtitle: 'Counter takeaway and calm table-to-home presentation',
    summary:
      'For dining rooms and cafés packing leftover dishes, counter lunches, or curated takeaway menus, a cohesive four-format system keeps storage tidy and presentation understated.',
    workflowPoints: [
      'Use 500 ML round bowls and rectangular containers for sides, salads, and lighter counter plates.',
      'Step up to 750 ML formats for fuller entrees while keeping one consistent visual finish across the menu.',
      'Evaluate sample units directly with your kitchen team to verify fit with specific dish temperatures and sauces.',
    ],
    recommendedSlugs: ['round-bowl-500', 'round-bowl-750'],
  },
  {
    id: 'cloud-kitchens-delivery',
    title: 'Cloud kitchens & delivery',
    subtitle: 'Repeatable packing stations and simplified SKU management',
    summary:
      'High-pace prep lines benefit from fewer, predictable container sizes. Standardising around 500 ML and 750 ML lidded formats reduces decision time on the packing pass.',
    workflowPoints: [
      'Rectangular 500 ML and 750 ML containers align neatly within flat-bottomed dispatch bags.',
      'Round 500 ML and 750 ML bowls keep bowl-led menus clearly separated from rectangular meal boxes.',
      'Request current specifications and trial samples before onboarding containers onto hot or chilled delivery routes.',
    ],
    recommendedSlugs: ['rectangle-500', 'rectangle-750'],
  },
  {
    id: 'caterers-events',
    title: 'Caterers & events',
    subtitle: 'Coordinated lidded service for off-site hospitality',
    summary:
      'Corporate luncheons, studio shoots, and private gatherings require packaging that looks composed when set out together and travels neatly with matching lids.',
    workflowPoints: [
      'Combine round and rectangular silhouettes to distinguish courses without introducing visual clutter.',
      'Order across a focused set of four SKUs to streamline event prep counts and staging.',
      'Contact BioPaatra ahead of scheduled events to confirm current lead times, case packs, and suitability.',
    ],
    recommendedSlugs: ['round-bowl-750', 'rectangle-750'],
  },
];

export const SUSTAINABILITY_PILLARS = [
  {
    number: '01',
    title: 'Material transparency',
    body: 'Responsible procurement starts with clear facts. Rather than publishing unverified shorthand claims, BioPaatra provides current material details and available technical sheets directly during product enquiry so procurement teams can review them against internal standards.',
  },
  {
    number: '02',
    title: 'Product suitability and practical design',
    body: 'Packaging only works when it fits real kitchen workflows. By focusing on four everyday formats—500 ML and 750 ML in round and rectangular designs with lids—we encourage right-sizing portions and avoiding unnecessary over-packaging.',
  },
  {
    number: '03',
    title: 'End-of-life clarity',
    body: 'Local waste, recycling, and composting infrastructure varies widely by municipality. Before making disposal claims to guests, we recommend reviewing current product specifications alongside the waste pathways available in your operating city.',
  },
  {
    number: '04',
    title: 'Evidence-based environmental claims',
    body: 'We deliberately avoid broad, unqualified labels such as “100% biodegradable”, “compostable”, “plastic-free”, or “carbon neutral” where independent certification or batch-specific verification has not been formally issued. Every environmental statement should match documented evidence.',
  },
];

export const ABOUT_VALUES = [
  {
    number: '01',
    title: 'Consideration',
    description:
      'Every format is chosen with respect for both the kitchen team packing it and the guest opening it—calm proportions, fitted lids, and zero visual distraction.',
  },
  {
    number: '02',
    title: 'Clarity',
    description:
      'We state what is confirmed and clearly mark what requires direct confirmation. Straightforward communication builds longer-lasting partnerships than inflated promises.',
  },
  {
    number: '03',
    title: 'Practicality',
    description:
      'Four dependable formats cover a wide spectrum of everyday food service needs without forcing operators to manage dozens of redundant container sizes.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'formats',
    question: 'What product formats does BioPaatra Products currently offer?',
    answer:
      'Our current range consists of four lidded food packaging formats: Round Bowl — 500 ML (with lid), Round Bowl — 750 ML (with lid), Rectangular Container — 500 ML (with lid), and Rectangular Container — 750 ML (with lid).',
  },
  {
    id: 'bulk',
    question: 'How do bulk and wholesale enquiries work?',
    answer:
      'You can submit your target formats, estimated quantity, and delivery city through our Contact page. Our team will follow up directly with current pricing, case-pack configurations, minimum order quantities, and dispatch timelines.',
  },
  {
    id: 'samples',
    question: 'Can we request samples to test with our menu before ordering?',
    answer:
      'Yes—we strongly encourage kitchens and procurement teams to evaluate containers alongside their actual dishes. Use the enquiry form and select "Sample request" so we can confirm current sample availability and dispatch options.',
  },
  {
    id: 'specifications',
    question: 'Where can I find dimensions, weights, and temperature guidance?',
    answer:
      'Exact dimensions, unit weights, thermal limits, and appliance suitability (such as microwave or cold storage use) are shared via our current product specification sheet. Please contact BioPaatra directly so we send you verified figures for the current production batch.',
  },
  {
    id: 'materials',
    question: 'Can you share material composition and compliance documentation?',
    answer:
      'Yes. Because material details, food-contact documentation, and end-of-life guidance should always be reviewed directly from current records rather than summarised loosely online, please request our current product documentation through the enquiry page.',
  },
  {
    id: 'branding',
    question: 'Is custom branding or printing available on containers or lids?',
    answer:
      'Custom branding availability depends on current production capabilities, format, and volume requirements. Please contact the BioPaatra team with your project details to check whether custom options are currently available.',
  },
  {
    id: 'delivery',
    question: 'Which cities do you deliver to, and what are typical lead times?',
    answer:
      'Delivery coverage and lead times depend on order volume and destination. Include your delivery city and approximate quantity in your enquiry so BioPaatra can confirm current logistics and scheduling.',
  },
];

export const ENQUIRY_TYPES: string[] = [...ALLOWED_ENQUIRY_TYPES];

export function getProductBySlug(slug?: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export type AnatomyPartId = 'lid' | 'rim' | 'chamber' | 'base';

export interface ProductAnatomyPart {
  id: AnatomyPartId;
  index: '01' | '02' | '03' | '04';
  title: string;
  subtitle: string;
  description: string;
  verifyPrompt: string;
}

export type WorkflowIconKey = 'prep' | 'portion' | 'seal' | 'dispatch';

export interface ProductWorkflowStage {
  step: '01' | '02' | '03' | '04';
  iconKey: WorkflowIconKey;
  title: string;
  caption: string;
  operationalCue: string;
}

export interface ProductHospitalityGuide {
  sectorId: 'restaurants-cafes' | 'cloud-kitchens-delivery' | 'caterers-events';
  sectorLabel: string;
  headline: string;
  evaluationExamples: string[];
  packingAdvantage: string;
  companionSlug: string;
  companionNote: string;
}

export interface ProductInfographicProfile {
  slug: string;
  formatCode: string;
  architecturalSummary: string;
  footprintCue: string;
  volumeRatioPercent: number;
  volumeDeltaLabel: string;
  pairingSlug: string;
  menuFitImage: string;
  menuFitImageAlt: string;
  menuFitCaption: string;
  anatomyParts: ProductAnatomyPart[];
  workflowStages: ProductWorkflowStage[];
  hospitalityGuides: ProductHospitalityGuide[];
  trialChecklist: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export const PRODUCT_INFOGRAPHICS: Record<string, ProductInfographicProfile> = {
  'round-bowl-500': {
    slug: 'round-bowl-500',
    formatCode: 'ROUND · 500 ML · WITH LID',
    architecturalSummary:
      'A compact circular vessel paired with a matching lid. The tapered bowl profile keeps individual portions composed while maintaining a modest footprint on prep counters and guest tables.',
    footprintCue: 'Circular plan · Compact 500 ML single-serving proportion',
    volumeRatioPercent: 66.7,
    volumeDeltaLabel: '66.7% of 750 ML bowl capacity (−250 ML)',
    pairingSlug: 'round-bowl-750',
    menuFitImage: menuFitRound500Img,
    menuFitImageAlt:
      'BioPaatra 500 ML round food bowl filled with an artisan starter salad beside its matching matte lid on a sunlit travertine café counter',
    menuFitCaption:
      'Illustrative café counter plating for the 500 ML Round Bowl (with matching lid). Confirm actual dish fit and temperature suitability with trial samples.',
    anatomyParts: [
      {
        id: 'lid',
        index: '01',
        title: 'Matched circular lid',
        subtitle: 'Included with every unit',
        description:
          'Supplied together with the 500 ML bowl so kitchen teams do not need to source third-party closures separately. Designed for calm, understated table-to-takeaway presentation.',
        verifyPrompt:
          'Confirm exact lid profile, stacking recess, and vent options on the current BioPaatra spec sheet.',
      },
      {
        id: 'rim',
        index: '02',
        title: 'Perimeter rim interface',
        subtitle: 'Continuous 360° circular lip',
        description:
          'A continuous circular upper lip provides an even seating perimeter for the matching lid and comfortable handling during fast counter packing.',
        verifyPrompt:
          'Evaluate closure fit directly with sample units for liquid-rich or steam-producing dishes.',
      },
      {
        id: 'chamber',
        index: '03',
        title: '500 ML vessel chamber',
        subtitle: 'Compact single-portion depth',
        description:
          'Proportioned around a 500 ML nominal fill volume—well suited to side dishes, light lunches, and measured single servings without excess headspace.',
        verifyPrompt:
          'Confirm exact brimful capacity, inner diameter, height (mm), and thermal guidance prior to ordering.',
      },
      {
        id: 'base',
        index: '04',
        title: 'Tapered bowl base',
        subtitle: 'Stable circular resting footprint',
        description:
          'Tapered sidewalls transition cleanly to a flat circular base so bowls sit steadily on dining tables, trays, and pass shelves.',
        verifyPrompt:
          'Confirm base diameter, unit weight, and nested stack height per case pack with BioPaatra.',
      },
    ],
    workflowStages: [
      {
        step: '01',
        iconKey: 'prep',
        title: 'Station staging',
        caption: 'Compact circular bowls and matching lids kept side by side at the pass.',
        operationalCue: 'Confirm nested stack counts and carton dimensions before shelf allocation.',
      },
      {
        step: '02',
        iconKey: 'portion',
        title: '500 ML portioning',
        caption: 'Consistent visual fill line for single servings, sides, or lighter bowl dishes.',
        operationalCue: 'Test actual ladle or scoop yields with samples to calibrate menu plating.',
      },
      {
        step: '03',
        iconKey: 'seal',
        title: 'Matched lid closure',
        caption: 'Pair directly with the included circular lid to close the bowl before dispatch.',
        operationalCue: 'Verify steam release and lid retention during trial runs with warm food.',
      },
      {
        step: '04',
        iconKey: 'dispatch',
        title: 'Counter & bag service',
        caption: 'Ready for direct counter handover or grouped alongside larger 750 ML bowls.',
        operationalCue: 'Pair with 750 ML Round Bowl for clear small-and-regular portion tiers.',
      },
    ],
    hospitalityGuides: [
      {
        sectorId: 'restaurants-cafes',
        sectorLabel: 'Restaurants & cafés',
        headline: 'Balanced single-portion bowl for sides, soups, and café counter plates',
        evaluationExamples: [
          'Side salads, grain accompaniments, and starter bowls',
          'Individual soups, dal, or curry portions paired with flatbreads',
          'Chilled desserts, fruit bowls, or breakfast granola cups',
        ],
        packingAdvantage:
          'Keeps smaller menu items presented in the exact same calm visual finish as full-size 750 ML bowls.',
        companionSlug: 'round-bowl-750',
        companionNote:
          'Step up to the 750 ML Round Bowl for full entrée bowls while keeping one unified circular design.',
      },
      {
        sectorId: 'cloud-kitchens-delivery',
        sectorLabel: 'Cloud kitchens & delivery',
        headline: 'Measured 500 ML add-ons and compact bowl SKUs on busy packing passes',
        evaluationExamples: [
          'Add-on gravies, raitas, and composed side bowls',
          'Half-portion noodle, rice, or protein bowl options',
          'Dedicated snack or starter portions packed alongside rectangular mains',
        ],
        packingAdvantage:
          'Helps separate circular bowl items from rectangular meal boxes so packers grab the right size immediately.',
        companionSlug: 'rectangle-500',
        companionNote:
          'Pair with the 500 ML Rectangular Container when packing flat accompaniments at the same nominal volume.',
      },
      {
        sectorId: 'caterers-events',
        sectorLabel: 'Caterers & events',
        headline: 'Composed individual lidded bowls for studio lunches and hosted spreads',
        evaluationExamples: [
          'Pre-portioned starter bowls arranged across buffet counters',
          'Individual salad or side portions with lids kept on until service',
          'Light afternoon tea-break snacks and chilled bowls',
        ],
        packingAdvantage:
          'Matching lids allow advance staging ahead of guest arrival with a quiet, coordinated table aesthetic.',
        companionSlug: 'round-bowl-750',
        companionNote:
          'Combine 500 ML and 750 ML Round Bowls to visually differentiate starters and main bowls.',
      },
    ],
    trialChecklist: [
      {
        step: '01',
        title: 'Confirm exact mm & unit weight',
        detail: 'Request the current BioPaatra spec sheet for verified height, diameter, and case pack.',
      },
      {
        step: '02',
        title: 'Review material & food-contact docs',
        detail: 'Obtain current material composition and compliance records directly for your procurement file.',
      },
      {
        step: '03',
        title: 'Run a live kitchen sample trial',
        detail: 'Test lid closure, fill height, and dish temperature suitability with your actual recipes.',
      },
      {
        step: '04',
        title: 'Confirm MOQ & city delivery',
        detail: 'Share estimated monthly volume and city to confirm pricing and dispatch scheduling.',
      },
    ],
  },

  'round-bowl-750': {
    slug: 'round-bowl-750',
    formatCode: 'ROUND · 750 ML · WITH LID',
    architecturalSummary:
      'The deeper circular format in the BioPaatra collection, pairing a generous 750 ML nominal capacity with a fitted matching lid for complete single-bowl meals.',
    footprintCue: 'Circular plan · Generous 750 ML full-meal proportion',
    volumeRatioPercent: 100,
    volumeDeltaLabel: '150% of 500 ML bowl capacity (+250 ML)',
    pairingSlug: 'round-bowl-500',
    menuFitImage: menuFitRound750Img,
    menuFitImageAlt:
      'BioPaatra 750 ML deep round food bowl filled with a composed grain and roasted vegetable meal beside its matching fitted lid on a warm stone table',
    menuFitCaption:
      'Illustrative full-meal grain bowl plating for the 750 ML Round Bowl (with matching lid). Evaluate with BioPaatra samples for your specific recipes.',
    anatomyParts: [
      {
        id: 'lid',
        index: '01',
        title: 'Fitted full-bowl lid',
        subtitle: 'Supplied matched to the 750 ML bowl',
        description:
          'Included with every 750 ML bowl to keep full composed dishes covered from kitchen pass through transit and table presentation.',
        verifyPrompt:
          'Confirm lid clearance for heaped toppings and exact lid material on the current spec sheet.',
      },
      {
        id: 'rim',
        index: '02',
        title: 'Wide circular rim',
        subtitle: '360° perimeter seating edge',
        description:
          'Provides an uncluttered circular opening for layering base grains, proteins, greens, and dressings cleanly without crowding the bowl edge.',
        verifyPrompt:
          'Test lid engagement with full 750 ML portions using physical trial samples from BioPaatra.',
      },
      {
        id: 'chamber',
        index: '03',
        title: '750 ML generous chamber',
        subtitle: '+250 ML over the 500 ML bowl',
        description:
          'Delivers 50% more nominal volume than the 500 ML round bowl—accommodating full one-bowl meals, abundant salads, or shared family sides.',
        verifyPrompt:
          'Confirm exact outer/inner dimensions (mm), weight, and thermal limits on the current spec sheet.',
      },
      {
        id: 'base',
        index: '04',
        title: 'Balanced deep base',
        subtitle: 'Grounded circular stability',
        description:
          'Engineered to rest stably under fuller meal weights on dining counters, catering tables, and dispatch trays.',
        verifyPrompt:
          'Confirm carton quantity, stacked height, and pallet/shelf clearance with BioPaatra.',
      },
    ],
    workflowStages: [
      {
        step: '01',
        iconKey: 'prep',
        title: 'Main-line staging',
        caption: 'Keep 750 ML bowls staged on the primary plating line for signature bowl dishes.',
        operationalCue: 'Review carton dimensions and storage footprint via the specification sheet.',
      },
      {
        step: '02',
        iconKey: 'portion',
        title: '750 ML full-meal build',
        caption: 'Generous capacity supports layered grains, greens, proteins, and sauces in one vessel.',
        operationalCue: 'Verify headspace for garnishes and sauces during in-kitchen sample testing.',
      },
      {
        step: '03',
        iconKey: 'seal',
        title: 'Matched lid closure',
        caption: 'Finish with the included matching lid for tidy stacking and protected service.',
        operationalCue: 'Check thermal suitability and closure performance across hot and chilled items.',
      },
      {
        step: '04',
        iconKey: 'dispatch',
        title: 'Direct table or bag handover',
        caption: 'Neutral matte presence moves effortlessly from takeaway bag to guest desk.',
        operationalCue: 'Combine with 500 ML Round Bowl to simplify regular-vs-large menu choices.',
      },
    ],
    hospitalityGuides: [
      {
        sectorId: 'restaurants-cafes',
        sectorLabel: 'Restaurants & cafés',
        headline: 'Full-portion circular vessel for signature grain bowls and mains',
        evaluationExamples: [
          'Composed nourish bowls, grain-and-protein plates, and entrée salads',
          'Generous pasta, noodle, or rice bowl takeaways',
          'Shared starter bowls or larger curry portions for two',
        ],
        packingAdvantage:
          'Allows full entrée plating in one cohesive bowl without needing multiple smaller containers.',
        companionSlug: 'round-bowl-500',
        companionNote:
          'Pair with the 500 ML Round Bowl for lighter portions, sides, and accompaniments.',
      },
      {
        sectorId: 'cloud-kitchens-delivery',
        sectorLabel: 'Cloud kitchens & delivery',
        headline: 'Primary SKU for bowl-led delivery brands seeking a calm, elevated unboxing',
        evaluationExamples: [
          'Flagship rice bowls, burrito bowls, and Asian noodle bowls',
          'Large salad deliveries with dressing cups packed alongside',
          'Family-size side curries or biryanis packed for home dining',
        ],
        packingAdvantage:
          'Standardising main bowls on a single 750 ML lidded SKU reduces packing station clutter.',
        companionSlug: 'rectangle-750',
        companionNote:
          'Pair with the 750 ML Rectangular Container to serve both bowl-led and box-led mains at equal capacity.',
      },
      {
        sectorId: 'caterers-events',
        sectorLabel: 'Caterers & events',
        headline: 'Generous individual meal bowls for corporate lunches and productions',
        evaluationExamples: [
          'Complete individual lunch bowls for workshops and film sets',
          'Abundant salad courses pre-packed with lids for crisp presentation',
          'Shared table bowls for small-group catering spreads',
        ],
        packingAdvantage:
          'Matches cleanly with the 500 ML round and 750 ML rectangular formats for multi-course event trays.',
        companionSlug: 'rectangle-750',
        companionNote:
          'Use alongside the 750 ML Rectangular Container to distinguish salad bowls from hot plated mains.',
      },
    ],
    trialChecklist: [
      {
        step: '01',
        title: 'Confirm exact mm & unit weight',
        detail: 'Request verified dimensions, height, and case pack counts for your current production batch.',
      },
      {
        step: '02',
        title: 'Verify material & compliance records',
        detail: 'Review current food-contact and material composition documentation from BioPaatra.',
      },
      {
        step: '03',
        title: 'Test fuller meal loads in-kitchen',
        detail: 'Evaluate lid fit, stacking behavior, and thermal performance on your heaviest 750 ML dishes.',
      },
      {
        step: '04',
        title: 'Confirm order quantity & lead time',
        detail: 'Provide target monthly volumes and delivery city for wholesale scheduling.',
      },
    ],
  },

  'rectangle-500': {
    slug: 'rectangle-500',
    formatCode: 'RECTANGULAR · 500 ML · WITH LID',
    architecturalSummary:
      'A crisp, straight-edged 500 ML rectangular container supplied with its matching lid. Its structured footprint packs efficiently into takeaway bags, insulated carriers, and chilled prep shelves.',
    footprintCue: 'Rectangular plan · Space-efficient 500 ML structured footprint',
    volumeRatioPercent: 66.7,
    volumeDeltaLabel: '66.7% of 750 ML rectangular capacity (−250 ML)',
    pairingSlug: 'rectangle-750',
    menuFitImage: menuFitRect500Img,
    menuFitImageAlt:
      'BioPaatra 500 ML rectangular food container plated with café starters, flatbread triangles, and greens beside its matching flat lid and kraft bag',
    menuFitCaption:
      'Illustrative side-by-side starter plating for the 500 ML Rectangular Container (with matching lid). Test bag fit and menu portions with physical samples.',
    anatomyParts: [
      {
        id: 'lid',
        index: '01',
        title: 'Matched rectangular lid',
        subtitle: 'Flat-top structured closure included',
        description:
          'Supplied together with the 500 ML rectangular base, creating a tidy flat upper surface that aligns neatly when staging multiple takeaway orders.',
        verifyPrompt:
          'Confirm exact lid design, stacking alignment, and sealing properties on the current spec sheet.',
      },
      {
        id: 'rim',
        index: '02',
        title: 'Straight-edged corner rim',
        subtitle: 'Rounded-corner rectangular perimeter',
        description:
          'Structured straight walls with gently radiused corners guide lid alignment smoothly and help prevent awkward edge overhang inside delivery bags.',
        verifyPrompt:
          'Inspect corner closure fit with physical samples across dry and sauce-based menu items.',
      },
      {
        id: 'chamber',
        index: '03',
        title: '500 ML rectangular chamber',
        subtitle: 'Linear layout for structured plating',
        description:
          'An elongated 500 ML nominal interior allows kitchens to arrange two complementary components side by side—such as a main item and garnish—without piling them vertically.',
        verifyPrompt:
          'Confirm exact length, width, height (mm), and thermal suitability with BioPaatra.',
      },
      {
        id: 'base',
        index: '04',
        title: 'Flat rectangular footprint',
        subtitle: 'Bag- and shelf-friendly geometry',
        description:
          'Maximises usable floor area inside flat-bottomed paper takeaway bags, dispatch crates, and cold-prep racking.',
        verifyPrompt:
          'Confirm base dimensions, unit weight, and case pack configuration prior to bulk ordering.',
      },
    ],
    workflowStages: [
      {
        step: '01',
        iconKey: 'prep',
        title: 'Grid-aligned staging',
        caption: 'Rectangular silhouettes align cleanly in rows across prep tables and pass shelves.',
        operationalCue: 'Confirm outer length and width on the spec sheet to match your prep trays.',
      },
      {
        step: '02',
        iconKey: 'portion',
        title: '500 ML linear plating',
        caption: 'Ideal for compact mains, side-by-side components, wraps, or cut accompaniments.',
        operationalCue: 'Trial with your menu items to confirm comfortable lid clearance before launch.',
      },
      {
        step: '03',
        iconKey: 'seal',
        title: 'Structured lid closure',
        caption: 'Seat the matching rectangular lid across all four corners for an orderly finish.',
        operationalCue: 'Test closure reliability and temperature tolerance with sample units.',
      },
      {
        step: '04',
        iconKey: 'dispatch',
        title: 'Tidy bag packing',
        caption: 'Straight edges sit flush inside flat takeaway bags and multi-order carrier boxes.',
        operationalCue: 'Stack or pair with 750 ML Rectangular Containers for consistent bag geometry.',
      },
    ],
    hospitalityGuides: [
      {
        sectorId: 'restaurants-cafes',
        sectorLabel: 'Restaurants & cafés',
        headline: 'Orderly 500 ML takeaway box for café sides, bakes, and light lunch plates',
        evaluationExamples: [
          'Half-sandwiches, savoury tarts, or baked counter items',
          'Starter skewers, dim sum, or dry appetisers with dipping pots',
          'Compact lunch plates where items sit cleanly side by side',
        ],
        packingAdvantage:
          'Offers a crisp, rectilinear presentation that mirrors plated café dishes rather than deep bowls.',
        companionSlug: 'rectangle-750',
        companionNote:
          'Pair with the 750 ML Rectangular Container for full entrée boxes in the same straight-edged family.',
      },
      {
        sectorId: 'cloud-kitchens-delivery',
        sectorLabel: 'Cloud kitchens & delivery',
        headline: 'Bag-efficient 500 ML container engineered for repeatable dispatch lines',
        evaluationExamples: [
          'Compact starter boxes, stir-fries, or dry snacks',
          'Half-portion meal prep trays and lunch combos',
          'Side dishes packed flat beneath or beside 750 ML meal boxes',
        ],
        packingAdvantage:
          'Straight sides minimise wasted corner space inside delivery bags and thermal dispatch carriers.',
        companionSlug: 'rectangle-750',
        companionNote:
          'Combine 500 ML and 750 ML Rectangular Containers to cover compact and full-size orders seamlessly.',
      },
      {
        sectorId: 'caterers-events',
        sectorLabel: 'Caterers & events',
        headline: 'Neat modular boxes for grab-and-go trays and boxed catering kits',
        evaluationExamples: [
          'Curated snack boxes for meetings and conferences',
          'Side courses or dessert boxes arranged neatly on catering tables',
          'Individual tasting portions kept covered until service',
        ],
        packingAdvantage:
          'Modular rectangular profiles line up without gaps on banquet tables and transport crates.',
        companionSlug: 'round-bowl-500',
        companionNote:
          'Pair with the 500 ML Round Bowl at equal volume to separate soup/salad items from dry boxes.',
      },
    ],
    trialChecklist: [
      {
        step: '01',
        title: 'Confirm exact L × W × H (mm)',
        detail: 'Request the current spec sheet to verify bag and shelf fit before ordering.',
      },
      {
        step: '02',
        title: 'Review material & food-contact docs',
        detail: 'Request current BioPaatra documentation for your kitchen compliance records.',
      },
      {
        step: '03',
        title: 'Trial with your delivery bags',
        detail: 'Check how the 500 ML container nests with your paper bags, sleeves, and hot/chilled dishes.',
      },
      {
        step: '04',
        title: 'Confirm pack sizes & city transit',
        detail: 'Share estimated volume and delivery city to confirm MOQ and dispatch timelines.',
      },
    ],
  },

  'rectangle-750': {
    slug: 'rectangle-750',
    formatCode: 'RECTANGULAR · 750 ML · WITH LID',
    architecturalSummary:
      'The most spacious rectangular format in the current BioPaatra lineup, combining a 750 ML nominal capacity with a matching lid for main-course meals and organised multi-item packing.',
    footprintCue: 'Rectangular plan · Spacious 750 ML main-course footprint',
    volumeRatioPercent: 100,
    volumeDeltaLabel: '150% of 500 ML rectangular capacity (+250 ML)',
    pairingSlug: 'rectangle-500',
    menuFitImage: menuFitRect750Img,
    menuFitImageAlt:
      'BioPaatra 750 ML rectangular food container plated with a complete main-course rice and grilled vegetable entrée beside its matching lid and stacked lidded boxes',
    menuFitCaption:
      'Illustrative main-course plating for the 750 ML Rectangular Container (with matching lid). Confirm dimensions and thermal suitability on the current spec sheet.',
    anatomyParts: [
      {
        id: 'lid',
        index: '01',
        title: 'Matched full-size lid',
        subtitle: 'Structured top supplied with every base',
        description:
          'Included with every 750 ML rectangular base, providing a clean flat crown suited to organised staging on dispatch counters and catering tables.',
        verifyPrompt:
          'Confirm exact lid material, clearance height, and stacking guidance on the current spec sheet.',
      },
      {
        id: 'rim',
        index: '02',
        title: 'Full-perimeter rectangular rim',
        subtitle: 'Four-sided corner-guided closure',
        description:
          'A crisp rectangular lip frames main-course plating cleanly and guides swift, repeatable lid placement during peak dinner service.',
        verifyPrompt:
          'Verify corner seal behavior with moist or sauced entrées using BioPaatra trial samples.',
      },
      {
        id: 'chamber',
        index: '03',
        title: '750 ML spacious chamber',
        subtitle: '+250 ML over the 500 ML rectangle',
        description:
          'Generous 750 ML nominal capacity accommodates full main courses, plated proteins with sides, or multi-component takeaway lunches in one vessel.',
        verifyPrompt:
          'Confirm exact length, width, height (mm), weight, and thermal limits on the current spec sheet.',
      },
      {
        id: 'base',
        index: '04',
        title: 'Structured full-meal base',
        subtitle: 'Orderly footprint for multi-item bags',
        description:
          'Sits flush against the bottom of flat takeaway bags and catering crates, keeping fuller meals poised during handover.',
        verifyPrompt:
          'Confirm case pack counts, carton dimensions, and MOQ directly with BioPaatra.',
      },
    ],
    workflowStages: [
      {
        step: '01',
        iconKey: 'prep',
        title: 'Entrée pass staging',
        caption: 'Stage 750 ML rectangular bases in neat rows for main-course packing.',
        operationalCue: 'Confirm outer dimensions on the spec sheet to align with pass warmers or shelves.',
      },
      {
        step: '02',
        iconKey: 'portion',
        title: '750 ML main plating',
        caption: 'Accommodates full entrées, rice-and-curry pairings, or composed meal boxes.',
        operationalCue: 'Test with your highest-volume entrée recipes during sample evaluation.',
      },
      {
        step: '03',
        iconKey: 'seal',
        title: 'Matched lid closure',
        caption: 'Close cleanly with the included rectangular lid for structured counter staging.',
        operationalCue: 'Confirm temperature suitability and lid performance across delivery transit times.',
      },
      {
        step: '04',
        iconKey: 'dispatch',
        title: 'Coordinated bag dispatch',
        caption: 'Packs cleanly alongside 500 ML rectangular sides in standard flat-bottom bags.',
        operationalCue: 'Use with 500 ML Rectangular Container for a unified two-tier box system.',
      },
    ],
    hospitalityGuides: [
      {
        sectorId: 'restaurants-cafes',
        sectorLabel: 'Restaurants & cafés',
        headline: 'Primary takeaway entrée container for plated restaurant mains',
        evaluationExamples: [
          'Full restaurant entrées with accompanying vegetables or grains',
          'Grilled proteins, flatbread combos, or composed café lunch boxes',
          'Generous baked dishes or pasta trays packed for home dining',
        ],
        packingAdvantage:
          'Preserves the horizontal geometry of a plated dining-room dish when transitioning to takeaway.',
        companionSlug: 'rectangle-500',
        companionNote:
          'Pair with the 500 ML Rectangular Container for starters, sides, and half-size portions.',
      },
      {
        sectorId: 'cloud-kitchens-delivery',
        sectorLabel: 'Cloud kitchens & delivery',
        headline: 'Workhorse 750 ML meal box built for orderly multi-order dispatch',
        evaluationExamples: [
          'Complete combo meals, bento-style trays, and rice-plus-curry mains',
          'Weekly meal-prep subscriptions requiring uniform fridge storage',
          'Full-size noodle, stir-fry, or roasted platter deliveries',
        ],
        packingAdvantage:
          'Straight walls pack cleanly in delivery bags and stack neatly on high-throughput packing passes.',
        companionSlug: 'rectangle-500',
        companionNote:
          'Keep 500 ML and 750 ML rectangular formats together to cover every meal-box tier with just two SKUs.',
      },
      {
        sectorId: 'caterers-events',
        sectorLabel: 'Caterers & events',
        headline: 'Spacious individual boxed-meal format for corporate & off-site events',
        evaluationExamples: [
          'Complete individual executive lunch boxes for conferences',
          'Coordinated crew meals for studio shoots and productions',
          'Structured main-course boxes paired with 500 ML round side bowls',
        ],
        packingAdvantage:
          'Flat lids and straight sides make counting, labelling, and arranging large event runs effortless.',
        companionSlug: 'round-bowl-500',
        companionNote:
          'Pair with the 500 ML Round Bowl for soups, salads, or desserts alongside boxed main courses.',
      },
    ],
    trialChecklist: [
      {
        step: '01',
        title: 'Confirm exact L × W × H (mm)',
        detail: 'Request the current BioPaatra spec sheet for verified dimensions and unit weight.',
      },
      {
        step: '02',
        title: 'Verify material & compliance records',
        detail: 'Review current food-contact and material composition sheets directly with BioPaatra.',
      },
      {
        step: '03',
        title: 'Run a full-course trial pack',
        detail: 'Evaluate sample units with your main dishes, sauces, and delivery bags before ordering.',
      },
      {
        step: '04',
        title: 'Confirm wholesale case packs & dispatch',
        detail: 'Share expected order quantities and city to confirm pricing and delivery schedules.',
      },
    ],
  },
};

export function getProductInfographic(slug: string): ProductInfographicProfile {
  return PRODUCT_INFOGRAPHICS[slug] ?? PRODUCT_INFOGRAPHICS['round-bowl-500'];
}

