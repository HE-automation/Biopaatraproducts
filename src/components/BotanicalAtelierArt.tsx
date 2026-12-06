import { motion, useReducedMotion } from 'motion/react';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from './MotionPrimitives';
import type { ProductCategory } from '../data/siteData';

/**
 * Unified Botanical Editorial Atelier Illustration System
 * -----------------------------------------------------
 * Consistent naturalist visual language across BioPaatra Products:
 * - Fine organic linework (1.1px – 1.4px, round caps)
 * - Palette locked to Forest (#294B37), Sage (#71836A), Natural Clay (#D8C8AE), Charcoal Ink (#20231D)
 * - Strictly decorative elements use aria-hidden="true" and pointer-events-none
 * - Honors prefers-reduced-motion cleanly (all artwork remains visible immediately)
 */

interface BotanicalCornerSprigProps {
  variant?: 'grain' | 'eucalyptus' | 'seed';
  tone?: 'dark-ink' | 'light-clay';
  className?: string;
}

export function BotanicalCornerSprig({
  variant = 'grain',
  tone = 'dark-ink',
  className = '',
}: BotanicalCornerSprigProps) {
  const prefersReduced = useReducedMotion();
  const primary = tone === 'light-clay' ? '#D8C8AE' : '#294B37';
  const secondary = tone === 'light-clay' ? '#F4F1E8' : '#71836A';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {variant === 'grain' && (
        <>
          {/* Curved botanical stem */}
          <motion.path
            d="M 28 202 C 62 156, 114 102, 186 30"
            stroke={primary}
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          />
          {/* Naturalist grain ears & slender leaves */}
          <motion.path
            d="M 78 142 C 66 116, 72 90, 96 82 C 98 108, 92 128, 78 142 Z"
            stroke={secondary}
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE_EDITORIAL }}
          />
          <motion.path
            d="M 104 114 C 128 106, 152 114, 162 134 C 138 136, 118 128, 104 114 Z"
            stroke={primary}
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.8, delay: 0.28, ease: EASE_EDITORIAL }}
          />
          <motion.path
            d="M 134 82 C 126 62, 134 44, 154 38 C 154 58, 146 72, 134 82 Z"
            stroke={secondary}
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, delay: 0.36, ease: EASE_EDITORIAL }}
          />
          {/* Fine central leaf veins */}
          <path
            d="M 78 142 Q 86 112 94 86 M 104 114 Q 130 120 156 131"
            stroke={primary}
            strokeOpacity="0.45"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          {/* Small agricultural seed grains */}
          <circle cx="174" cy="42" r="2.2" fill={primary} fillOpacity="0.55" />
          <circle cx="192" cy="24" r="1.8" fill={secondary} fillOpacity="0.65" />
        </>
      )}

      {variant === 'eucalyptus' && (
        <>
          <motion.path
            d="M 18 190 C 74 170, 128 126, 194 48"
            stroke={primary}
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
          />
          <motion.ellipse
            cx="84"
            cy="142"
            rx="18"
            ry="11"
            transform="rotate(-32 84 142)"
            stroke={secondary}
            strokeWidth="1.1"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
          />
          <motion.ellipse
            cx="132"
            cy="128"
            rx="19"
            ry="11.5"
            transform="rotate(24 132 128)"
            stroke={primary}
            strokeWidth="1.1"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE_EDITORIAL }}
          />
          <motion.ellipse
            cx="148"
            cy="82"
            rx="15"
            ry="9.5"
            transform="rotate(-44 148 82)"
            stroke={secondary}
            strokeWidth="1.1"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.38, ease: EASE_EDITORIAL }}
          />
          <motion.ellipse
            cx="184"
            cy="64"
            rx="12"
            ry="7.5"
            transform="rotate(14 184 64)"
            stroke={primary}
            strokeWidth="1.05"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.44, ease: EASE_EDITORIAL }}
          />
        </>
      )}

      {variant === 'seed' && (
        <>
          {/* Organic concentric fibre arcs + seed pod */}
          <motion.path
            d="M 24 184 C 72 184, 146 138, 198 62"
            stroke={primary}
            strokeWidth="1.15"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
          />
          <motion.path
            d="M 46 198 C 94 190, 160 148, 206 86"
            stroke={secondary}
            strokeWidth="0.95"
            strokeDasharray="4 4"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.05, delay: 0.15, ease: EASE_EDITORIAL }}
          />
          <path
            d="M 118 134 C 122 104, 146 86, 174 88 C 170 116, 148 134, 118 134 Z"
            stroke={primary}
            strokeWidth="1.15"
          />
          <path
            d="M 118 134 C 138 118, 154 104, 172 90"
            stroke={secondary}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

/**
 * Fibre-inspired interwoven contour divider between editorial bands.
 * Adds organic material depth without crowding content or adding height clutter.
 */
interface FibreContourBandProps {
  className?: string;
}

export function FibreContourBand({ className = '' }: FibreContourBandProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1240 44"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-9"
        fill="none"
      >
        <motion.path
          d="M 0 22 C 180 8, 360 36, 560 22 C 740 10, 960 34, 1240 20"
          stroke="#294B37"
          strokeOpacity="0.2"
          strokeWidth="1.1"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
        />
        <motion.path
          d="M 0 26 C 210 38, 410 10, 620 22 C 830 34, 1020 12, 1240 25"
          stroke="#71836A"
          strokeOpacity="0.22"
          strokeWidth="0.95"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.25, delay: 0.1, ease: EASE_EDITORIAL }}
        />
        {/* Subtle centered botanical seed emblem */}
        <g transform="translate(620, 22)">
          <circle r="4.5" fill="#F4F1E8" stroke="#294B37" strokeOpacity="0.45" strokeWidth="1" />
          <circle r="1.6" fill="#294B37" fillOpacity="0.55" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Accurate restrained outline silhouette glyph representing BioPaatra's real formats:
 * Round Bowl (500 ML / 750 ML) or Rectangular Container (500 ML / 750 ML), always with lid.
 */
interface ProductSilhouetteGlyphProps {
  category: ProductCategory;
  capacityMl: 500 | 750;
  className?: string;
}

export function ProductSilhouetteGlyph({
  category,
  capacityMl,
  className = 'h-6 w-9',
}: ProductSilhouetteGlyphProps) {
  const isRound = category === 'round';
  const isLarge = capacityMl === 750;
  const bottomY = isLarge ? 25 : 22;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 42 28"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      {isRound ? (
        <>
          {/* Matching circular lid */}
          <ellipse cx="21" cy="7.5" rx="15" ry="2.7" stroke="#294B37" strokeWidth="1.2" />
          {/* Tapered round bowl elevation */}
          <path
            d={`M 7 9.5 L 11.5 ${bottomY} Q 21 ${bottomY + 2} 30.5 ${bottomY} L 35 9.5`}
            stroke="#20231D"
            strokeOpacity="0.72"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="12"
            y1={isLarge ? 16 : 15}
            x2="30"
            y2={isLarge ? 16 : 15}
            stroke="#71836A"
            strokeOpacity="0.55"
            strokeDasharray="2 2"
            strokeWidth="0.9"
          />
        </>
      ) : (
        <>
          {/* Matching flat rectangular lid */}
          <rect
            x="5"
            y="6"
            width="32"
            height="3.5"
            rx="1.5"
            stroke="#294B37"
            strokeWidth="1.2"
          />
          {/* Structured rectangular container elevation */}
          <path
            d={`M 6.5 9.5 L 9.5 ${bottomY} L 32.5 ${bottomY} L 35.5 9.5`}
            stroke="#20231D"
            strokeOpacity="0.72"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="10"
            y1={isLarge ? 16 : 15}
            x2="32"
            y2={isLarge ? 16 : 15}
            stroke="#71836A"
            strokeOpacity="0.55"
            strokeDasharray="2 2"
            strokeWidth="0.9"
          />
        </>
      )}
    </svg>
  );
}

/**
 * Custom botanical-atelier micro-glyphs for BioPaatra's 4 core principles
 * and 3 company values — cohesive thin-line craft matching the SVG system.
 */
export function PrincipleAtelierIcon({
  index,
  className = 'h-4 w-4',
}: {
  index: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {index === 0 && (
        /* Material transparency: document leaf seal */
        <>
          <path d="M6 3.5h8.5L19 8v12.5H6z" />
          <path d="M14.5 3.5V8H19" />
          <path d="M9.5 15.5c.4-2.8 2.2-4.6 5-5-.4 2.8-2.2 4.6-5 5Z" />
        </>
      )}
      {index === 1 && (
        /* Food-first thinking: calm lidded bowl */
        <>
          <ellipse cx="12" cy="9" rx="8.5" ry="2.2" />
          <path d="M4.5 10.2 6.8 18.5c2.8 1.2 7.6 1.2 10.4 0l2.3-8.3" />
          <path d="M12 4.5v2" />
        </>
      )}
      {index === 2 && (
        /* Useful formats: 2x2 round + rectangular format matrix */
        <>
          <circle cx="7.5" cy="7.5" r="3" />
          <circle cx="16.5" cy="7.5" r="3.6" />
          <rect x="4.5" y="14.5" width="6" height="4.5" rx="1.2" />
          <rect x="13" y="14" width="7.5" height="5.5" rx="1.4" />
        </>
      )}
      {index >= 3 && (
        /* Considered future: sprouting botanical stem */
        <>
          <path d="M12 20V10" />
          <path d="M12 12.5C8.5 12.5 6 10 6 6.5c3.5 0 6 2.5 6 6Z" />
          <path d="M12 10.5c0-3.2 2.4-5.5 5.8-5.5 0 3.2-2.4 5.5-5.8 5.5Z" />
          <path d="M7.5 20h9" />
        </>
      )}
    </svg>
  );
}

/**
 * Contextual editorial workflow diagram tailored to each hospitality sector on SolutionsPage.
 */
interface SectorWorkflowDiagramProps {
  sectorId: string;
}

const SECTOR_STEPS: Record<string, { label: string; sub: string }[]> = {
  'restaurants-cafes': [
    { label: 'Counter prep', sub: '500 & 750 ML ready' },
    { label: 'Plated portion', sub: 'Calm matte vessel' },
    { label: 'Lidded table-to-home', sub: 'Matched closure' },
  ],
  'cloud-kitchens-delivery': [
    { label: 'Pass staging', sub: 'Focused 4-SKU line' },
    { label: 'Bag alignment', sub: 'Tidy dispatch fit' },
    { label: 'Verified route', sub: 'Sample-tested seal' },
  ],
  'caterers-events': [
    { label: 'Batch count', sub: 'Coordinated sets' },
    { label: 'Course distinction', sub: 'Round + rectangular' },
    { label: 'Composed spread', sub: 'Covered until service' },
  ],
};

export function SectorWorkflowDiagram({ sectorId }: SectorWorkflowDiagramProps) {
  const prefersReduced = useReducedMotion();
  const steps = SECTOR_STEPS[sectorId] ?? SECTOR_STEPS['restaurants-cafes'];

  return (
    <div className="rounded-2xl border border-[#20231D]/10 bg-[#FAF8F3]/85 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6B55]">
          Service sequence diagram
        </span>
        <span className="text-[11px] text-[#20231D]/50">Conceptual workflow</span>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Desktop fine connecting line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 6"
          preserveAspectRatio="none"
          className="hidden sm:block absolute top-4 left-[16%] right-[16%] w-[68%] h-1.5 pointer-events-none"
          fill="none"
        >
          <motion.line
            x1="0"
            y1="3"
            x2="300"
            y2="3"
            stroke="#294B37"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          />
        </svg>

        {steps.map((step, i) => (
          <div
            key={step.label}
            className="relative z-10 flex sm:flex-col items-center sm:text-center gap-3 sm:gap-1.5"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#294B37]/30 bg-[#F4F1E8] font-display text-xs font-semibold text-[#294B37] tabular-nums">
              0{i + 1}
            </span>
            <div>
              <p className="font-display text-xs font-semibold text-[#20231D]">{step.label}</p>
              <p className="text-[11px] text-[#20231D]/62">{step.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Conceptual Sustainability Lifecycle & Procurement Decision Diagram
 * Explicitly distinguishes conceptual illustration from batch-verified product documentation.
 */
const DECISION_NODES = [
  {
    step: '01',
    title: 'Right-size the format',
    detail: 'Choose between 500 ML and 750 ML round or rectangular formats to avoid excess material.',
  },
  {
    step: '02',
    title: 'Review current records',
    detail: 'Inspect batch-applicable material composition and compliance sheets directly from BioPaatra.',
  },
  {
    step: '03',
    title: 'Trial in real service',
    detail: 'Evaluate sample containers with actual menu temperatures, moisture, and delivery times.',
  },
  {
    step: '04',
    title: 'Match local disposal',
    detail: 'Align disposal guidance with verified municipal waste pathways in your operating city.',
  },
];

export function LifecycleDecisionDiagram() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative rounded-3xl border border-[#20231D]/12 bg-[#FAF8F3] p-6 sm:p-8 md:p-10 overflow-hidden">
      <BotanicalCornerSprig
        variant="seed"
        className="hidden md:block absolute -right-8 -top-8 h-48 w-48 opacity-20"
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#20231D]/10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5B6B55]">
            Conceptual decision framework
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#20231D]">
            How responsible procurement moves from{' '}
            <span className="font-editorial italic font-normal text-[#294B37]">
              format to disposal.
            </span>
          </h3>
        </div>
        <p className="text-xs leading-relaxed text-[#5B6B55] max-w-xs md:text-right">
          Conceptual procurement diagram — not a certified lifecycle assessment. Always verify
          current batch documentation with BioPaatra.
        </p>
      </div>

      {/* Four-node conceptual visual diagram */}
      <div className="relative z-10 mt-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 18"
          preserveAspectRatio="none"
          className="hidden lg:block absolute top-6 left-[10%] right-[10%] w-[80%] h-4 pointer-events-none"
          fill="none"
        >
          <motion.path
            d="M 0 9 C 160 2, 340 16, 500 9 C 660 2, 840 16, 1000 9"
            stroke="#294B37"
            strokeOpacity="0.38"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
          />
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DECISION_NODES.map((node, idx) => (
            <motion.div
              key={node.step}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
              className="relative rounded-2xl border border-[#20231D]/10 bg-[#F4F1E8]/85 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F3] border border-[#294B37]/30 font-display text-xs font-semibold text-[#294B37] tabular-nums">
                  {node.step}
                </span>
                <svg aria-hidden="true" viewBox="0 0 28 16" className="h-4 w-7" fill="none">
                  <path
                    d="M 2 13 C 10 11, 17 6, 25 3"
                    stroke="#71836A"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 11 9 C 12 4, 17 2, 21 4 C 18 8, 15 9.5, 11 9 Z"
                    stroke="#294B37"
                    strokeWidth="1"
                  />
                </svg>
              </div>
              <h4 className="font-display text-base font-semibold text-[#20231D]">{node.title}</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-[#20231D]/72">{node.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial spot illustration for Support (FAQ) and Contact sidebars:
 * Restrained naturalist botanical sprig paired with BioPaatra's round & rectangular lidded outlines.
 */
export function AtelierVesselsSpot({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 120"
      fill="none"
      className={`w-full max-w-[260px] h-auto pointer-events-none select-none ${className}`}
    >
      {/* Subtle architectural baseline */}
      <line
        x1="12"
        y1="96"
        x2="268"
        y2="96"
        stroke="#20231D"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Organic botanical branch arcing gently behind vessels */}
      <motion.path
        d="M 22 92 C 74 42, 168 24, 256 34"
        stroke="#71836A"
        strokeOpacity="0.55"
        strokeWidth="1.15"
        strokeLinecap="round"
        initial={prefersReduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
      />
      <path
        d="M 186 30 C 194 16, 210 12, 222 18 C 212 28, 200 32, 186 30 Z"
        stroke="#294B37"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M 218 32 C 228 36, 238 44, 240 54 C 228 52, 220 44, 218 32 Z"
        stroke="#71836A"
        strokeOpacity="0.55"
        strokeWidth="1"
      />

      {/* Round Bowl silhouette (left) */}
      <g transform="translate(36, 48)">
        <path
          d="M 6 12 L 16 46 Q 44 50 72 46 L 82 12 Z"
          fill="#FAF8F3"
          stroke="#20231D"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <ellipse
          cx="44"
          cy="10"
          rx="39"
          ry="5.5"
          fill="#F4F1E8"
          stroke="#294B37"
          strokeWidth="1.35"
        />
      </g>

      {/* Rectangular Container silhouette (right) */}
      <g transform="translate(136, 52)">
        <path
          d="M 6 10 L 12 42 L 96 42 L 102 10 Z"
          fill="#FAF8F3"
          stroke="#20231D"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <rect
          x="3"
          y="4"
          width="102"
          height="6.5"
          rx="2.5"
          fill="#F4F1E8"
          stroke="#294B37"
          strokeWidth="1.35"
        />
      </g>

      <text
        x="140"
        y="112"
        textAnchor="middle"
        fill="#5B6B55"
        fontSize="9"
        letterSpacing="1.5"
        fontFamily="DM Sans, sans-serif"
      >
        ROUND &amp; RECTANGULAR · 500 ML &amp; 750 ML
      </text>
    </svg>
  );
}
