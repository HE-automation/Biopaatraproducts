import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Minimize2, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PRODUCTS,
  getProductBySlug,
  getProductInfographic,
  type AnatomyPartId,
  type ProductItem,
  type WorkflowIconKey,
} from '../data/siteData';
import { SafeImage, SectionLabel } from './EditorialPrimitives';
import {
  EASE_EDITORIAL,
  EditorialMaskReveal,
  FadeRise,
  MagneticControl,
  MaterialImageReveal,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

/* -------------------------------------------------------------------------- */
/*  INFOGRAPHIC 01 — Interactive Architectural Blueprint & Exploded Anatomy   */
/* -------------------------------------------------------------------------- */

interface BlueprintProps {
  product: ProductItem;
  activePart: AnatomyPartId;
  onSelectPart: (id: AnatomyPartId) => void;
  exploded: boolean;
}

function ArchitecturalBlueprintSvg({
  product,
  activePart,
  onSelectPart,
  exploded,
}: BlueprintProps) {
  const prefersReduced = useReducedMotion();
  const isRound = product.category === 'round';
  const isLarge = product.capacityMl === 750;

  // Geometry calibrated proportionally (750 ML is visibly deeper/fuller than 500 ML)
  const vesselTopY = 172;
  const vesselBottomY = isLarge ? 308 : 268;
  const vesselHeight = vesselBottomY - vesselTopY;
  const fillTopY = vesselTopY + Math.round(vesselHeight * 0.22);

  const lidLiftY = exploded ? -52 : 0;

  const partStroke = (id: AnatomyPartId, fallback = '#20231D') =>
    activePart === id ? '#294B37' : fallback;

  const partStrokeWidth = (id: AnatomyPartId, base = 1.6) =>
    activePart === id ? base + 1.1 : base;

  const pinCoords: Record<AnatomyPartId, { x: number; y: number; index: string }> = isRound
    ? {
        lid: { x: 245, y: exploded ? 108 : 156, index: '01' },
        rim: { x: 382, y: 174, index: '02' },
        chamber: { x: 245, y: vesselTopY + vesselHeight * 0.56, index: '03' },
        base: { x: 332, y: vesselBottomY + 4, index: '04' },
      }
    : {
        lid: { x: 245, y: exploded ? 106 : 156, index: '01' },
        rim: { x: 396, y: 174, index: '02' },
        chamber: { x: 245, y: vesselTopY + vesselHeight * 0.54, index: '03' },
        base: { x: 360, y: vesselBottomY + 4, index: '04' },
      };

  const springTransition = prefersReduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 170, damping: 22, mass: 0.9 };

  return (
    <svg
      viewBox="0 0 640 390"
      role="img"
      aria-label={`Interactive architectural blueprint for ${product.name} showing lid, rim, ${product.capacityLabel} chamber, and base`}
      className="w-full h-auto select-none"
      fill="none"
    >
      <defs>
        <pattern
          id={`blueprint-grid-${product.slug}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#20231D"
            strokeOpacity="0.055"
            strokeWidth="0.75"
          />
        </pattern>

        <linearGradient id={`body-tone-${product.slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCFBF7" />
          <stop offset="55%" stopColor="#EFEADD" />
          <stop offset="100%" stopColor="#DFD5C2" />
        </linearGradient>

        <linearGradient id={`lid-tone-${product.slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EAE3D3" />
        </linearGradient>

        <linearGradient id={`volume-fill-${product.slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#294B37" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#71836A" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Architectural drafting grid backdrop */}
      <rect
        x="1"
        y="1"
        width="638"
        height="388"
        rx="18"
        fill="#FAF8F3"
        stroke="#20231D"
        strokeOpacity="0.08"
      />
      <rect
        x="1"
        y="1"
        width="638"
        height="388"
        rx="18"
        fill={`url(#blueprint-grid-${product.slug})`}
      />

      {/* Corner registration marks & drafting header */}
      <g stroke="#20231D" strokeOpacity="0.22" strokeWidth="1">
        <path d="M 22 30 V 22 H 30" />
        <path d="M 618 30 V 22 H 610" />
        <path d="M 22 360 V 368 H 30" />
        <path d="M 618 360 V 368 H 610" />
      </g>

      <text
        x="34"
        y="40"
        fill="#5B6B55"
        fontSize="10"
        fontWeight="600"
        letterSpacing="1.8"
        fontFamily="DM Sans, sans-serif"
      >
        ELEVATION · {isRound ? 'CIRCULAR VESSEL' : 'RECTANGULAR VESSEL'}
      </text>
      <text
        x="34"
        y="56"
        fill="#20231D"
        fillOpacity="0.52"
        fontSize="10.5"
        fontFamily="DM Sans, sans-serif"
      >
        Nominal volume: {product.capacityLabel} · {exploded ? 'Exploded lid assembly' : 'Closed lid profile'}
      </text>

      {/* Top-Right Inset: TOP-DOWN PLAN VIEW */}
      <g transform="translate(454, 24)">
        <rect
          x="0"
          y="0"
          width="160"
          height="132"
          rx="12"
          fill="#F4F1E8"
          fillOpacity="0.92"
          stroke="#20231D"
          strokeOpacity="0.12"
        />
        <text
          x="14"
          y="22"
          fill="#5B6B55"
          fontSize="9"
          fontWeight="600"
          letterSpacing="1.6"
          fontFamily="DM Sans, sans-serif"
        >
          TOP PLAN VIEW
        </text>

        {/* Crosshair centerlines */}
        <line
          x1="80"
          y1="34"
          x2="80"
          y2="112"
          stroke="#20231D"
          strokeOpacity="0.16"
          strokeDasharray="3 3"
          strokeWidth="0.9"
        />
        <line
          x1="20"
          y1="73"
          x2="140"
          y2="73"
          stroke="#20231D"
          strokeOpacity="0.16"
          strokeDasharray="3 3"
          strokeWidth="0.9"
        />

        {isRound ? (
          <>
            <circle
              cx="80"
              cy="73"
              r={isLarge ? 35 : 31}
              fill={`url(#body-tone-${product.slug})`}
              stroke={activePart === 'rim' || activePart === 'lid' ? '#294B37' : '#20231D'}
              strokeWidth={activePart === 'rim' || activePart === 'lid' ? 2 : 1.3}
            />
            <circle
              cx="80"
              cy="73"
              r={isLarge ? 29 : 25}
              fill="none"
              stroke="#294B37"
              strokeOpacity="0.4"
              strokeDasharray="2.5 2.5"
              strokeWidth="1"
            />
            <circle
              cx="80"
              cy="73"
              r={isLarge ? 20 : 17}
              fill="none"
              stroke={activePart === 'base' ? '#294B37' : '#20231D'}
              strokeOpacity={activePart === 'base' ? 0.9 : 0.25}
              strokeWidth={activePart === 'base' ? 1.8 : 1}
            />
          </>
        ) : (
          <>
            <rect
              x={isLarge ? 28 : 34}
              y={isLarge ? 44 : 47}
              width={isLarge ? 104 : 92}
              height={isLarge ? 58 : 52}
              rx="10"
              fill={`url(#body-tone-${product.slug})`}
              stroke={activePart === 'rim' || activePart === 'lid' ? '#294B37' : '#20231D'}
              strokeWidth={activePart === 'rim' || activePart === 'lid' ? 2 : 1.3}
            />
            <rect
              x={isLarge ? 35 : 41}
              y={isLarge ? 50 : 53}
              width={isLarge ? 90 : 78}
              height={isLarge ? 46 : 40}
              rx="7"
              fill="none"
              stroke="#294B37"
              strokeOpacity="0.4"
              strokeDasharray="2.5 2.5"
              strokeWidth="1"
            />
            <rect
              x={isLarge ? 43 : 48}
              y={isLarge ? 57 : 59}
              width={isLarge ? 74 : 64}
              height={isLarge ? 32 : 28}
              rx="5"
              fill="none"
              stroke={activePart === 'base' ? '#294B37' : '#20231D'}
              strokeOpacity={activePart === 'base' ? 0.9 : 0.25}
              strokeWidth={activePart === 'base' ? 1.8 : 1}
            />
          </>
        )}

        <text
          x="80"
          y="123"
          textAnchor="middle"
          fill="#20231D"
          fillOpacity="0.58"
          fontSize="9"
          fontFamily="DM Sans, sans-serif"
        >
          {isRound ? '360° circular footprint' : 'Straight-edged footprint'}
        </text>
      </g>

      {/* Ground baseline shadow */}
      <ellipse
        cx="245"
        cy={vesselBottomY + 12}
        rx={isRound ? (isLarge ? 106 : 96) : isLarge ? 132 : 120}
        ry="9"
        fill="#20231D"
        fillOpacity="0.08"
      />

      {/* Vertical alignment guides when lid is exploded */}
      <motion.g
        initial={false}
        animate={{ opacity: exploded ? 1 : 0 }}
        transition={{ duration: 0.28 }}
      >
        <line
          x1={isRound ? 116 : 96}
          y1="126"
          x2={isRound ? 116 : 96}
          y2={vesselTopY - 4}
          stroke="#294B37"
          strokeOpacity="0.38"
          strokeDasharray="4 4"
          strokeWidth="1.1"
        />
        <line
          x1={isRound ? 374 : 394}
          y1="126"
          x2={isRound ? 374 : 394}
          y2={vesselTopY - 4}
          stroke="#294B37"
          strokeOpacity="0.38"
          strokeDasharray="4 4"
          strokeWidth="1.1"
        />
        <line
          x1="245"
          y1="130"
          x2="245"
          y2={vesselTopY - 8}
          stroke="#71836A"
          strokeOpacity="0.5"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
      </motion.g>

      {/* VESSEL BODY & CHAMBER (Static Elevation Base) */}
      {isRound ? (
        <g>
          {/* Tapered round bowl outer body */}
          <path
            d={`M 116 ${vesselTopY}
                L 146 ${vesselBottomY - 12}
                Q 152 ${vesselBottomY + 4} 245 ${vesselBottomY + 4}
                Q 338 ${vesselBottomY + 4} 344 ${vesselBottomY - 12}
                L 374 ${vesselTopY} Z`}
            fill={`url(#body-tone-${product.slug})`}
            stroke={partStroke('chamber', '#20231D')}
            strokeWidth={partStrokeWidth('chamber', 1.65)}
            className="transition-colors duration-200 cursor-pointer"
            onClick={() => onSelectPart('chamber')}
          />

          {/* Subtle internal nominal volume fill indicator */}
          <path
            d={`M ${116 + 10} ${fillTopY}
                Q 245 ${fillTopY + 12} ${374 - 10} ${fillTopY}
                L 343 ${vesselBottomY - 14}
                Q 336 ${vesselBottomY} 245 ${vesselBottomY}
                Q 154 ${vesselBottomY} 147 ${vesselBottomY - 14} Z`}
            fill={`url(#volume-fill-${product.slug})`}
            className="pointer-events-none"
          />
          <path
            d={`M ${116 + 10} ${fillTopY} Q 245 ${fillTopY + 12} ${374 - 10} ${fillTopY}`}
            stroke="#294B37"
            strokeOpacity="0.35"
            strokeDasharray="4 3"
            strokeWidth="1.1"
            className="pointer-events-none"
          />

          {/* Base resting contour highlight */}
          <path
            d={`M 148 ${vesselBottomY - 6} Q 245 ${vesselBottomY + 10} 342 ${vesselBottomY - 6}`}
            stroke={partStroke('base', '#20231D')}
            strokeOpacity={activePart === 'base' ? 1 : 0.45}
            strokeWidth={partStrokeWidth('base', 1.4)}
            strokeLinecap="round"
            className="cursor-pointer"
            onClick={() => onSelectPart('base')}
          />

          {/* Rim elliptical opening */}
          <ellipse
            cx="245"
            cy={vesselTopY}
            rx="129"
            ry="18"
            fill="#F5F1E6"
            stroke={partStroke('rim', '#20231D')}
            strokeWidth={partStrokeWidth('rim', 1.7)}
            className="cursor-pointer"
            onClick={() => onSelectPart('rim')}
          />
          <ellipse
            cx="245"
            cy={vesselTopY}
            rx="120"
            ry="13"
            fill="none"
            stroke={activePart === 'rim' ? '#294B37' : '#71836A'}
            strokeOpacity={activePart === 'rim' ? 0.9 : 0.45}
            strokeWidth="1.1"
            className="pointer-events-none"
          />
        </g>
      ) : (
        <g>
          {/* Structured rectangular container outer body */}
          <path
            d={`M 96 ${vesselTopY}
                L 116 ${vesselBottomY - 8}
                Q 119 ${vesselBottomY + 4} 134 ${vesselBottomY + 4}
                L 356 ${vesselBottomY + 4}
                Q 371 ${vesselBottomY + 4} 374 ${vesselBottomY - 8}
                L 394 ${vesselTopY} Z`}
            fill={`url(#body-tone-${product.slug})`}
            stroke={partStroke('chamber', '#20231D')}
            strokeWidth={partStrokeWidth('chamber', 1.65)}
            className="transition-colors duration-200 cursor-pointer"
            onClick={() => onSelectPart('chamber')}
          />

          {/* Subtle sidewall corner creases for rectangular architectural depth */}
          <line
            x1="138"
            y1={vesselTopY + 12}
            x2="148"
            y2={vesselBottomY - 2}
            stroke="#20231D"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1="352"
            y1={vesselTopY + 12}
            x2="342"
            y2={vesselBottomY - 2}
            stroke="#20231D"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          {/* Subtle internal nominal volume fill indicator */}
          <path
            d={`M 104 ${fillTopY}
                L 386 ${fillTopY}
                L 372 ${vesselBottomY - 10}
                Q 369 ${vesselBottomY} 355 ${vesselBottomY}
                L 135 ${vesselBottomY}
                Q 121 ${vesselBottomY} 118 ${vesselBottomY - 10} Z`}
            fill={`url(#volume-fill-${product.slug})`}
            className="pointer-events-none"
          />
          <line
            x1="104"
            y1={fillTopY}
            x2="386"
            y2={fillTopY}
            stroke="#294B37"
            strokeOpacity="0.35"
            strokeDasharray="4 3"
            strokeWidth="1.1"
            className="pointer-events-none"
          />

          {/* Base resting contour highlight */}
          <path
            d={`M 124 ${vesselBottomY + 4} L 366 ${vesselBottomY + 4}`}
            stroke={partStroke('base', '#20231D')}
            strokeOpacity={activePart === 'base' ? 1 : 0.45}
            strokeWidth={partStrokeWidth('base', 2)}
            strokeLinecap="round"
            className="cursor-pointer"
            onClick={() => onSelectPart('base')}
          />

          {/* Rectangular rim flange */}
          <rect
            x="92"
            y={vesselTopY - 7}
            width="306"
            height="14"
            rx="6"
            fill="#F5F1E6"
            stroke={partStroke('rim', '#20231D')}
            strokeWidth={partStrokeWidth('rim', 1.7)}
            className="cursor-pointer"
            onClick={() => onSelectPart('rim')}
          />
          <line
            x1="104"
            y1={vesselTopY}
            x2="386"
            y2={vesselTopY}
            stroke={activePart === 'rim' ? '#294B37' : '#71836A'}
            strokeOpacity={activePart === 'rim' ? 0.9 : 0.45}
            strokeWidth="1.1"
            className="pointer-events-none"
          />
        </g>
      )}

      {/* Volume readout label inside chamber */}
      <g className="pointer-events-none">
        <text
          x="245"
          y={vesselTopY + vesselHeight * 0.52 - 18}
          textAnchor="middle"
          fill="#294B37"
          fontSize="16"
          fontWeight="700"
          fontFamily="Manrope, sans-serif"
        >
          {product.capacityLabel}
        </text>
        <text
          x="245"
          y={vesselTopY + vesselHeight * 0.52 - 4}
          textAnchor="middle"
          fill="#5B6B55"
          fontSize="9.5"
          fontWeight="500"
          letterSpacing="0.8"
          fontFamily="DM Sans, sans-serif"
        >
          NOMINAL CAPACITY
        </text>
      </g>

      {/* ANIMATED MATCHING LID ASSEMBLY */}
      <motion.g
        initial={false}
        animate={{ y: lidLiftY }}
        transition={springTransition}
        className="cursor-pointer"
        onClick={() => onSelectPart('lid')}
      >
        {isRound ? (
          <>
            {/* Lid outer flange */}
            <path
              d="M 111 169 C 111 153, 148 144, 245 144 C 342 144, 379 153, 379 169 C 379 178, 342 185, 245 185 C 148 185, 111 178, 111 169 Z"
              fill={`url(#lid-tone-${product.slug})`}
              stroke={partStroke('lid', '#20231D')}
              strokeWidth={partStrokeWidth('lid', 1.7)}
            />
            {/* Raised crown recess */}
            <ellipse
              cx="245"
              cy="160"
              rx="108"
              ry="11"
              fill="#FAF8F3"
              stroke={activePart === 'lid' ? '#294B37' : '#20231D'}
              strokeOpacity={activePart === 'lid' ? 0.9 : 0.35}
              strokeWidth="1.2"
            />
          </>
        ) : (
          <>
            {/* Rectangular lid stepped crown */}
            <path
              d="M 88 168 L 96 150 Q 100 144 112 144 L 378 144 Q 390 144 394 150 L 402 168 Q 402 175 394 175 L 96 175 Q 88 175 88 168 Z"
              fill={`url(#lid-tone-${product.slug})`}
              stroke={partStroke('lid', '#20231D')}
              strokeWidth={partStrokeWidth('lid', 1.7)}
            />
            <rect
              x="114"
              y="150"
              width="262"
              height="10"
              rx="4"
              fill="#FAF8F3"
              stroke={activePart === 'lid' ? '#294B37' : '#20231D'}
              strokeOpacity={activePart === 'lid' ? 0.9 : 0.32}
              strokeWidth="1.1"
            />
          </>
        )}
      </motion.g>

      {/* Honest architectural dimension callout lines */}
      <g stroke="#5B6B55" strokeOpacity="0.65" strokeWidth="1">
        {/* Vertical height guide on right side of vessel */}
        <line x1="422" y1={vesselTopY} x2="422" y2={vesselBottomY + 4} />
        <line x1="417" y1={vesselTopY} x2="427" y2={vesselTopY} />
        <line x1="417" y1={vesselBottomY + 4} x2="427" y2={vesselBottomY + 4} />
      </g>
      <text
        x="434"
        y={vesselTopY + vesselHeight / 2 - 4}
        fill="#20231D"
        fontSize="10"
        fontWeight="600"
        fontFamily="DM Sans, sans-serif"
      >
        Height (H)
      </text>
      <text
        x="434"
        y={vesselTopY + vesselHeight / 2 + 10}
        fill="#5B6B55"
        fontSize="9.5"
        fontStyle="italic"
        fontFamily="DM Sans, sans-serif"
      >
        Confirm mm on spec sheet
      </text>

      {/* Horizontal width/diameter guide below base */}
      <g stroke="#5B6B55" strokeOpacity="0.65" strokeWidth="1">
        <line
          x1={isRound ? 116 : 96}
          y1={vesselBottomY + 34}
          x2={isRound ? 374 : 394}
          y2={vesselBottomY + 34}
        />
        <line
          x1={isRound ? 116 : 96}
          y1={vesselBottomY + 29}
          x2={isRound ? 116 : 96}
          y2={vesselBottomY + 39}
        />
        <line
          x1={isRound ? 374 : 394}
          y1={vesselBottomY + 29}
          x2={isRound ? 374 : 394}
          y2={vesselBottomY + 39}
        />
      </g>
      <text
        x="245"
        y={vesselBottomY + 50}
        textAnchor="middle"
        fill="#5B6B55"
        fontSize="9.5"
        fontFamily="DM Sans, sans-serif"
      >
        {isRound ? 'Diameter (Ø) & unit weight' : 'Length × Width (L × W) & unit weight'} — confirm on current BioPaatra spec sheet
      </text>

      {/* Interactive numbered callout pins (01-04) */}
      {(Object.keys(pinCoords) as AnatomyPartId[]).map((id) => {
        const pin = pinCoords[id];
        const isActive = activePart === id;
        return (
          <g
            key={id}
            transform={`translate(${pin.x}, ${pin.y})`}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Inspect part ${pin.index}: ${id}`}
            onClick={() => onSelectPart(id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectPart(id);
              }
            }}
          >
            {isActive && (
              <circle
                r="17"
                fill="#294B37"
                fillOpacity="0.14"
                stroke="#294B37"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
            )}
            <circle
              r="12"
              fill={isActive ? '#294B37' : '#FAF8F3'}
              stroke="#294B37"
              strokeWidth="1.6"
            />
            <text
              y="3.5"
              textAnchor="middle"
              fill={isActive ? '#F4F1E8' : '#294B37'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              {pin.index}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  INFOGRAPHIC 02 — Visual Range Scale & Capacity Comparison (Exported)      */
/* -------------------------------------------------------------------------- */

interface RangeScaleInfographicProps {
  activeSlug?: string;
  compactHeader?: boolean;
}

type CompareFocus = 'all' | 'capacity' | 'silhouette';

function MiniVesselSilhouette({
  category,
  capacityMl,
  isHighlighted,
}: {
  category: 'round' | 'rectangular';
  capacityMl: 500 | 750;
  isHighlighted: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const isRound = category === 'round';
  const fillRatio = capacityMl === 750 ? 1 : 0.667;
  const vesselHeight = capacityMl === 750 ? 58 : 42;
  const baseY = 92;
  const topY = baseY - vesselHeight;
  const fillHeight = Math.round(vesselHeight * 0.78);
  const fillY = baseY - fillHeight;

  return (
    <svg
      viewBox="0 0 140 112"
      aria-hidden="true"
      className="w-full max-w-[140px] h-auto mx-auto"
      fill="none"
    >
      {/* Subtle baseline */}
      <line
        x1="16"
        y1={baseY + 6}
        x2="124"
        y2={baseY + 6}
        stroke="#20231D"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Top-plan mini badge in top-right */}
      {isRound ? (
        <circle
          cx="118"
          cy="18"
          r="9"
          fill="#F4F1E8"
          stroke={isHighlighted ? '#294B37' : '#71836A'}
          strokeWidth="1.2"
        />
      ) : (
        <rect
          x="106"
          y="11"
          width="22"
          height="14"
          rx="3"
          fill="#F4F1E8"
          stroke={isHighlighted ? '#294B37' : '#71836A'}
          strokeWidth="1.2"
        />
      )}

      {/* Container body */}
      {isRound ? (
        <>
          <path
            d={`M 24 ${topY} L 36 ${baseY} Q 70 ${baseY + 5} 104 ${baseY} L 116 ${topY} Z`}
            fill={isHighlighted ? '#EDE7D8' : '#F4F1E8'}
            stroke={isHighlighted ? '#294B37' : '#20231D'}
            strokeOpacity={isHighlighted ? 1 : 0.55}
            strokeWidth={isHighlighted ? 1.8 : 1.3}
          />
          <motion.path
            initial={prefersReduced ? false : { opacity: 0, scaleY: 0.2 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: `70px ${baseY}px` }}
            d={`M 28 ${fillY} L 37 ${baseY - 1} Q 70 ${baseY + 3} 103 ${baseY - 1} L 112 ${fillY} Z`}
            fill={isHighlighted ? '#294B37' : '#71836A'}
            fillOpacity={isHighlighted ? 0.22 : 0.16}
          />
          {/* Lid */}
          <ellipse
            cx="70"
            cy={topY - 2}
            rx="47"
            ry="6.5"
            fill="#FAF8F3"
            stroke={isHighlighted ? '#294B37' : '#20231D'}
            strokeOpacity={isHighlighted ? 1 : 0.65}
            strokeWidth={isHighlighted ? 1.7 : 1.25}
          />
        </>
      ) : (
        <>
          <path
            d={`M 20 ${topY} L 28 ${baseY} L 112 ${baseY} L 120 ${topY} Z`}
            fill={isHighlighted ? '#EDE7D8' : '#F4F1E8'}
            stroke={isHighlighted ? '#294B37' : '#20231D'}
            strokeOpacity={isHighlighted ? 1 : 0.55}
            strokeWidth={isHighlighted ? 1.8 : 1.3}
          />
          <motion.path
            initial={prefersReduced ? false : { opacity: 0, scaleY: 0.2 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: `70px ${baseY}px` }}
            d={`M 23 ${fillY} L 29 ${baseY - 1} L 111 ${baseY - 1} L 117 ${fillY} Z`}
            fill={isHighlighted ? '#294B37' : '#71836A'}
            fillOpacity={isHighlighted ? 0.22 : 0.16}
          />
          {/* Flat lid */}
          <rect
            x="17"
            y={topY - 7}
            width="106"
            height="8"
            rx="3.5"
            fill="#FAF8F3"
            stroke={isHighlighted ? '#294B37' : '#20231D'}
            strokeOpacity={isHighlighted ? 1 : 0.65}
            strokeWidth={isHighlighted ? 1.7 : 1.25}
          />
        </>
      )}

      {/* Scale ratio readout */}
      <text
        x="70"
        y="108"
        textAnchor="middle"
        fill={isHighlighted ? '#294B37' : '#5B6B55'}
        fontSize="9"
        fontWeight="600"
        fontFamily="DM Sans, sans-serif"
      >
        {Math.round(fillRatio * 100)}% RELATIVE VOLUME
      </text>
    </svg>
  );
}

export function RangeScaleInfographic({
  activeSlug,
  compactHeader = false,
}: RangeScaleInfographicProps) {
  const prefersReduced = useReducedMotion();
  const [focusMode, setFocusMode] = useState<CompareFocus>('all');

  const focusSummary: Record<CompareFocus, string> = {
    all: 'All four current BioPaatra SKUs—each supplied with its matching lid across two shapes and two nominal capacities.',
    capacity:
      '750 ML formats provide 1.5× the nominal capacity of 500 ML formats (+250 ML)—ideal for two-tier small and main menu sizing.',
    silhouette:
      'Round bowls suit composed bowls, soups, and salads; rectangular containers pack flush inside flat takeaway bags and meal trays.',
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <SectionLabel>Visual Scale Comparison</SectionLabel>
          <EditorialMaskReveal>
            <h2
              className={`font-display font-semibold tracking-tight text-[#20231D] ${
                compactHeader ? 'text-2xl sm:text-3xl' : 'text-2xl sm:text-3xl md:text-[34px]'
              }`}
            >
              Compare capacity & geometry{' '}
              <span className="font-editorial italic font-normal text-[#294B37]">
                at a glance.
              </span>
            </h2>
          </EditorialMaskReveal>
          <p className="text-sm leading-relaxed text-[#20231D]/72">{focusSummary[focusMode]}</p>
        </div>

        {/* Interactive Focus Switcher */}
        <div
          role="tablist"
          aria-label="Highlight comparison lens"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#E9E7DC] p-1 border border-[#20231D]/10 self-start"
        >
          {(
            [
              { id: 'all', label: 'All four' },
              { id: 'capacity', label: '500 vs 750 ML' },
              { id: 'silhouette', label: 'Round vs Rectangular' },
            ] as const
          ).map((tab) => {
            const selected = focusMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFocusMode(tab.id)}
                className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selected ? 'text-[#F4F1E8]' : 'text-[#20231D]/74 hover:text-[#20231D]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={
                      prefersReduced
                        ? undefined
                        : `range-scale-focus-${activeSlug ?? 'catalogue'}`
                    }
                    transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#294B37]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Four Proportional Visual Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PRODUCTS.map((item, idx) => {
          const isCurrent = item.slug === activeSlug;
          const volumePct = item.capacityMl === 750 ? 100 : 66.7;
          const activeProduct = activeSlug ? getProductBySlug(activeSlug) : undefined;
          const sameAxisHighlight =
            focusMode === 'capacity'
              ? item.capacityMl === 750
              : focusMode === 'silhouette'
                ? activeProduct
                  ? item.category === activeProduct.category
                  : item.category === 'round'
                : isCurrent;

          const cardInner = (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_EDITORIAL }}
              className={`group relative h-full rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 ${
                isCurrent
                  ? 'border-[#294B37] bg-[#FAF8F3] ring-1 ring-[#294B37]/25'
                  : sameAxisHighlight
                    ? 'border-[#294B37]/45 bg-[#FAF8F3] hover:border-[#294B37]'
                    : 'border-[#20231D]/10 bg-[#FAF8F3]/85 hover:border-[#294B37]/45 hover:bg-[#FAF8F3]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-[11px] font-medium tabular-nums">
                  <span className={isCurrent ? 'text-[#294B37] font-semibold' : 'text-[#5B6B55]'}>
                    {isCurrent ? 'Viewing now' : item.categoryLabel}
                  </span>
                  <span className="text-[#20231D]/55">{item.lidIncluded}</span>
                </div>

                {/* Proportional SVG silhouette */}
                <div className="py-2">
                  <MiniVesselSilhouette
                    category={item.category}
                    capacityMl={item.capacityMl}
                    isHighlighted={isCurrent || sameAxisHighlight}
                  />
                </div>

                {/* Title & Volume Gauge */}
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#20231D] group-hover:text-[#294B37] transition-colors">
                      {item.shortName}
                    </h3>
                    <span className="font-display text-sm font-semibold text-[#294B37] tabular-nums">
                      {item.capacityLabel}
                    </span>
                  </div>

                  {/* Animated capacity scale bar */}
                  <div className="space-y-1.5">
                    <div className="h-2 w-full rounded-full bg-[#E9E7DC] overflow-hidden">
                      <motion.div
                        initial={prefersReduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{
                          duration: 0.75,
                          delay: 0.1 + idx * 0.08,
                          ease: EASE_EDITORIAL,
                        }}
                        style={{
                          width: `${volumePct}%`,
                          transformOrigin: '0% 50%',
                        }}
                        className={`h-full rounded-full ${
                          isCurrent || sameAxisHighlight ? 'bg-[#294B37]' : 'bg-[#71836A]/70'
                        }`}
                      />
                    </div>
                    <p className="text-[11px] text-[#20231D]/62 tabular-nums">
                      {item.capacityMl === 500
                        ? 'Base tier · Compact single portion'
                        : '+250 ML (+50%) · Full-meal capacity'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#20231D]/8 flex items-center justify-between text-xs font-medium">
                <span className="text-[#20231D]/58">
                  {item.category === 'round' ? 'Circular plan' : 'Straight-edged plan'}
                </span>
                {isCurrent ? (
                  <span className="text-[#294B37]">Active format</span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#294B37]">
                    <span>Inspect</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                )}
              </div>
            </motion.div>
          );

          return isCurrent ? (
            <div key={item.slug}>{cardInner}</div>
          ) : (
            <Link key={item.slug} to={`/products/${item.slug}`} className="block h-full">
              {cardInner}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  INFOGRAPHIC 03 — Kitchen-to-Table 4-Stage Visual Service Flow             */
/* -------------------------------------------------------------------------- */

function StageIllustration({
  iconKey,
  category,
  active,
}: {
  iconKey: WorkflowIconKey;
  category: 'round' | 'rectangular';
  active: boolean;
}) {
  const stroke = active ? '#294B37' : '#20231D';
  const accent = '#71836A';
  const isRound = category === 'round';

  return (
    <svg viewBox="0 0 84 64" aria-hidden="true" className="h-14 w-auto" fill="none">
      {iconKey === 'prep' && (
        <>
          {/* Nested stacked containers */}
          {isRound ? (
            <>
              <ellipse cx="42" cy="48" rx="22" ry="5" stroke={stroke} strokeWidth="1.4" />
              <path d="M 22 39 L 25 48 M 62 39 L 59 48" stroke={stroke} strokeWidth="1.4" />
              <ellipse
                cx="42"
                cy="38"
                rx="23"
                ry="5"
                fill="#FAF8F3"
                stroke={stroke}
                strokeWidth="1.4"
              />
              <path d="M 20 28 L 22 38 M 64 28 L 62 38" stroke={stroke} strokeWidth="1.4" />
              <ellipse
                cx="42"
                cy="27"
                rx="24"
                ry="5.5"
                fill="#EDE7D8"
                stroke="#294B37"
                strokeWidth="1.6"
              />
            </>
          ) : (
            <>
              <rect
                x="18"
                y="42"
                width="48"
                height="10"
                rx="2.5"
                stroke={stroke}
                strokeWidth="1.4"
              />
              <rect
                x="16"
                y="30"
                width="52"
                height="10"
                rx="2.5"
                fill="#FAF8F3"
                stroke={stroke}
                strokeWidth="1.4"
              />
              <rect
                x="14"
                y="18"
                width="56"
                height="10"
                rx="2.5"
                fill="#EDE7D8"
                stroke="#294B37"
                strokeWidth="1.6"
              />
            </>
          )}
        </>
      )}

      {iconKey === 'portion' && (
        <>
          {/* Vessel with measured fill indicator */}
          {isRound ? (
            <>
              <path
                d="M 18 26 L 26 50 Q 42 54 58 50 L 66 26 Z"
                fill="#FAF8F3"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <path
                d="M 22 36 Q 42 40 62 36 L 57 49 Q 42 52 27 49 Z"
                fill="#294B37"
                fillOpacity="0.18"
              />
              <ellipse cx="42" cy="26" rx="24" ry="5" fill="#F4F1E8" stroke={stroke} strokeWidth="1.4" />
            </>
          ) : (
            <>
              <path
                d="M 14 26 L 19 50 L 65 50 L 70 26 Z"
                fill="#FAF8F3"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <rect x="18" y="36" width="48" height="13" fill="#294B37" fillOpacity="0.18" />
              <line x1="14" y1="26" x2="70" y2="26" stroke={stroke} strokeWidth="1.6" />
            </>
          )}
          {/* Downward portioning chevron */}
          <path
            d="M 42 8 V 20 M 37 15 L 42 20 L 47 15"
            stroke="#294B37"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {iconKey === 'seal' && (
        <>
          {/* Lid closing neatly onto container */}
          {isRound ? (
            <>
              <path
                d="M 20 34 L 26 52 Q 42 55 58 52 L 64 34 Z"
                fill="#FAF8F3"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <ellipse
                cx="42"
                cy="20"
                rx="25"
                ry="5"
                fill="#EDE7D8"
                stroke="#294B37"
                strokeWidth="1.6"
              />
            </>
          ) : (
            <>
              <path
                d="M 16 34 L 20 52 L 64 52 L 68 34 Z"
                fill="#FAF8F3"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <rect
                x="14"
                y="16"
                width="56"
                height="6.5"
                rx="3"
                fill="#EDE7D8"
                stroke="#294B37"
                strokeWidth="1.6"
              />
            </>
          )}
          <path
            d="M 42 25 V 32 M 38 29 L 42 32.5 L 46 29"
            stroke={accent}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {iconKey === 'dispatch' && (
        <>
          {/* Takeaway carrier bag with vessel seated cleanly inside */}
          <path
            d="M 22 22 H 62 L 66 54 H 18 L 22 22 Z"
            fill="#FAF8F3"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 33 22 V 16 C 33 11.5, 51 11.5, 51 16 V 22"
            stroke="#294B37"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {isRound ? (
            <ellipse
              cx="42"
              cy="41"
              rx="14"
              ry="7"
              fill="#294B37"
              fillOpacity="0.16"
              stroke="#294B37"
              strokeWidth="1.3"
            />
          ) : (
            <rect
              x="27"
              y="34"
              width="30"
              height="13"
              rx="2.5"
              fill="#294B37"
              fillOpacity="0.16"
              stroke="#294B37"
              strokeWidth="1.3"
            />
          )}
        </>
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  MAIN PRODUCT INFOGRAPHIC SUITE                                            */
/* -------------------------------------------------------------------------- */

interface ProductInfographicSuiteProps {
  product: ProductItem;
}

export function ProductInfographicSuite({ product }: ProductInfographicSuiteProps) {
  const prefersReduced = useReducedMotion();
  const profile = getProductInfographic(product.slug);

  const [activePartId, setActivePartId] = useState<AnatomyPartId>('lid');
  const [exploded, setExploded] = useState(true);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeSectorId, setActiveSectorId] = useState<
    'restaurants-cafes' | 'cloud-kitchens-delivery' | 'caterers-events'
  >('restaurants-cafes');

  // Reset interactive states smoothly whenever user switches between SKUs
  useEffect(() => {
    setActivePartId('lid');
    setExploded(true);
    setActiveStageIdx(0);
    setActiveSectorId('restaurants-cafes');
  }, [product.slug]);

  const activePart =
    profile.anatomyParts.find((part) => part.id === activePartId) ?? profile.anatomyParts[0];

  const activeGuide =
    profile.hospitalityGuides.find((g) => g.sectorId === activeSectorId) ??
    profile.hospitalityGuides[0];

  const companionProduct = getProductBySlug(activeGuide.companionSlug);

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      {/* ==================================================================== */}
      {/* INFOGRAPHIC 01: ARCHITECTURAL ANATOMY BLUEPRINT                      */}
      {/* ==================================================================== */}
      <section className="py-16 md:py-24 border-b border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="space-y-3 max-w-2xl">
              <SectionLabel>Format Anatomy</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl md:text-[36px] font-semibold tracking-tight text-[#20231D] leading-[1.12]">
                  Inside the {product.shortName.toLowerCase()},{' '}
                  <span className="font-editorial italic font-normal text-[#294B37]">
                    layer by layer.
                  </span>
                </h2>
              </EditorialMaskReveal>
              <p className="text-sm sm:text-base leading-relaxed text-[#20231D]/74">
                {profile.architecturalSummary}
              </p>
            </div>

            {/* Exploded / Assembled Toggle */}
            <div className="inline-flex items-center gap-1 rounded-full bg-[#E9E7DC] p-1 border border-[#20231D]/10 self-start">
              <button
                type="button"
                aria-pressed={exploded}
                onClick={() => setExploded(true)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  exploded ? 'text-[#F4F1E8]' : 'text-[#20231D]/75 hover:text-[#20231D]'
                }`}
              >
                {exploded && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'blueprint-mode-pill'}
                    transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#294B37]"
                  />
                )}
                <Layers className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Exploded lid</span>
              </button>
              <button
                type="button"
                aria-pressed={!exploded}
                onClick={() => setExploded(false)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  !exploded ? 'text-[#F4F1E8]' : 'text-[#20231D]/75 hover:text-[#20231D]'
                }`}
              >
                {!exploded && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'blueprint-mode-pill'}
                    transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#294B37]"
                  />
                )}
                <Minimize2 className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Assembled</span>
              </button>
            </div>
          </div>

          {/* Interactive Blueprint + Callout Ledger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Architectural Drafting Canvas */}
            <FadeRise className="lg:col-span-7 space-y-3">
              <div className="rounded-3xl border border-[#20231D]/12 bg-[#FAF8F3] p-3 sm:p-4">
                <ArchitecturalBlueprintSvg
                  product={product}
                  activePart={activePartId}
                  onSelectPart={setActivePartId}
                  exploded={exploded}
                />
              </div>

              {/* Zero-pill key facts strip beneath drawing */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[#20231D]/65 tabular-nums">
                <span className="font-medium text-[#5B6B55]">{profile.footprintCue}</span>
                <span>Select pins 01–04 to inspect each component</span>
              </div>
            </FadeRise>

            {/* Right: 4-Part Interactive Anatomy Ledger */}
            <div className="lg:col-span-5 space-y-3">
              {profile.anatomyParts.map((part) => {
                const isSelected = part.id === activePartId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActivePartId(part.id)}
                    aria-expanded={isSelected}
                    className={`w-full text-left rounded-2xl border p-5 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#294B37] bg-[#FAF8F3] shadow-[0_10px_28px_-18px_rgba(41,75,55,0.28)]'
                        : 'border-[#20231D]/10 bg-[#FAF8F3]/65 hover:border-[#294B37]/40 hover:bg-[#FAF8F3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
                            isSelected
                              ? 'bg-[#294B37] text-[#F4F1E8]'
                              : 'bg-[#E9E7DC] text-[#294B37]'
                          }`}
                        >
                          {part.index}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold text-[#20231D]">
                            {part.title}
                          </h3>
                          <p className="text-xs text-[#5B6B55] mt-0.5">{part.subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-4 border-t border-[#20231D]/10 space-y-2.5 pl-10">
                            <p className="text-sm leading-relaxed text-[#20231D]/78">
                              {part.description}
                            </p>
                            <p className="text-xs leading-relaxed text-[#294B37] italic">
                              {part.verifyPrompt}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}

              {/* Quick summary bar for screen readers / quick verification */}
              <div className="rounded-2xl bg-[#E9E7DC]/75 border border-[#20231D]/8 px-5 py-3.5 text-xs leading-relaxed text-[#20231D]/72">
                <strong className="font-semibold text-[#20231D]">Inspecting {activePart.index}:</strong>{' '}
                Illustrations show schematic format geometry. Exact wall thickness, dimensions, and
                unit weight are confirmed on BioPaatra&apos;s current specification sheet.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* INFOGRAPHIC 02: VISUAL RANGE SCALE COMPARISON                        */}
      {/* ==================================================================== */}
      <section className="py-16 md:py-24 bg-[#E9E7DC]/55 border-b border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <RangeScaleInfographic activeSlug={product.slug} />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* INFOGRAPHIC 03: KITCHEN-TO-TABLE 4-STAGE VISUAL SERVICE FLOW         */}
      {/* ==================================================================== */}
      <section className="py-16 md:py-24 bg-[#F4F1E8] border-b border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="max-w-2xl space-y-3 pb-12">
            <SectionLabel>Service Flow</SectionLabel>
            <EditorialMaskReveal>
              <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-[#20231D]">
                From prep station to{' '}
                <span className="font-editorial italic font-normal text-[#294B37]">
                  lidded handover.
                </span>
              </h2>
            </EditorialMaskReveal>
            <p className="text-sm sm:text-base leading-relaxed text-[#20231D]/72">
              How the {product.name} integrates across a four-step food service sequence—with clear
              checkpoints to evaluate during kitchen trials.
            </p>
          </div>

          {/* Connected 4-stage visual diagram */}
          <div className="relative">
            {/* Desktop connecting SVG flow line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 12"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-[42px] left-[8%] right-[8%] w-[84%] h-3 pointer-events-none"
              fill="none"
            >
              <line
                x1="0"
                y1="6"
                x2="1000"
                y2="6"
                stroke="#20231D"
                strokeOpacity="0.12"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <motion.line
                x1="0"
                y1="6"
                x2="1000"
                y2="6"
                stroke="#294B37"
                strokeWidth="1.8"
                initial={prefersReduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.0, ease: EASE_EDITORIAL }}
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {profile.workflowStages.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <motion.button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                    className={`group relative text-left rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#294B37] bg-[#FAF8F3] shadow-[0_12px_30px_-20px_rgba(41,75,55,0.28)]'
                        : 'border-[#20231D]/10 bg-[#FAF8F3]/75 hover:border-[#294B37]/45'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
                            isActive
                              ? 'bg-[#294B37] text-[#F4F1E8]'
                              : 'bg-[#E9E7DC] text-[#294B37]'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B6B55]">
                          Stage {stage.step}
                        </span>
                      </div>

                      <div className="py-1">
                        <StageIllustration
                          iconKey={stage.iconKey}
                          category={product.category}
                          active={isActive}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-display text-base font-semibold text-[#20231D]">
                          {stage.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#20231D]/74">{stage.caption}</p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#20231D]/10">
                      <p className="text-xs leading-relaxed text-[#294B37]">
                        {stage.operationalCue}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* INFOGRAPHIC 04: HOSPITALITY PAIRING & PRE-ORDER VERIFICATION MAP     */}
      {/* ==================================================================== */}
      <section className="py-16 md:py-24 bg-[#F4F1E8] border-b border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="space-y-3 max-w-2xl">
              <SectionLabel>Menu & Service Fit</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-[#20231D]">
                  Where the {product.capacityLabel} {product.shortName.toLowerCase()}{' '}
                  <span className="font-editorial italic font-normal text-[#294B37]">
                    works best.
                  </span>
                </h2>
              </EditorialMaskReveal>
            </div>

            {/* Interactive Sector Switcher */}
            <div
              role="tablist"
              aria-label="Filter hospitality pairing guide by kitchen sector"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#E9E7DC] p-1 border border-[#20231D]/10 self-start"
            >
              {profile.hospitalityGuides.map((guide) => {
                const selected = guide.sectorId === activeSectorId;
                return (
                  <button
                    key={guide.sectorId}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSectorId(guide.sectorId)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected ? 'text-[#F4F1E8]' : 'text-[#20231D]/75 hover:text-[#20231D]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'hospitality-guide-pill'}
                        transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#294B37]"
                      />
                    )}
                    <span className="relative z-10">{guide.sectorLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Bespoke Menu & Service Fit Visual + Sector Pairing Card */}
            <div className="lg:col-span-7 flex flex-col rounded-3xl border border-[#20231D]/12 bg-[#FAF8F3] overflow-hidden">
              {/* Dedicated Plated Menu & Service Fit Photography */}
              <div className="p-4 sm:p-5 pb-0">
                <MaterialImageReveal className="group relative rounded-2xl overflow-hidden border border-[#20231D]/10 bg-[#E9E7DC] aspect-[16/9]">
                  <SafeImage
                    src={profile.menuFitImage}
                    alt={profile.menuFitImageAlt}
                    fallbackLabel={`${product.name} in service`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161914]/65 via-[#161914]/20 to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 text-[11px] font-medium text-[#F4F1E8]/92 tabular-nums">
                    <span>In-service presentation · {product.name}</span>
                    <span className="hidden sm:inline text-[#D8C8AE]">
                      {activeGuide.sectorLabel}
                    </span>
                  </div>
                </MaterialImageReveal>
                <p className="mt-2.5 px-1 text-[11px] leading-relaxed text-[#20231D]/60">
                  {profile.menuFitCaption}
                </p>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGuide.sectorId}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  className="flex-1 p-6 sm:p-8 pt-6 flex flex-col justify-between gap-7"
                >
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5B6B55]">
                        {activeGuide.sectorLabel} · {product.capacityLabel}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#20231D]">
                        {activeGuide.headline}
                      </h3>
                    </div>

                    {/* Dish format evaluation examples */}
                    <div className="space-y-3">
                      <p className="text-xs font-medium text-[#20231D]/58">
                        Everyday menu formats to evaluate during sampling:
                      </p>
                      <ul className="space-y-2.5">
                        {activeGuide.evaluationExamples.map((example) => (
                          <li
                            key={example}
                            className="flex items-start gap-3 rounded-xl bg-[#F4F1E8] px-4 py-3 text-sm text-[#20231D]/82 border border-[#20231D]/8"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#294B37] shrink-0 mt-0.5" />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-sm leading-relaxed text-[#20231D]/74">
                      <strong className="font-semibold text-[#20231D]">Operational fit:</strong>{' '}
                      {activeGuide.packingAdvantage}
                    </p>
                  </div>

                  {/* Paired Companion SKU Card */}
                  {companionProduct && (
                    <div className="pt-5 border-t border-[#20231D]/10">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5B6B55] mb-3">
                        Recommended companion in the BioPaatra range
                      </p>
                      <Link
                        to={`/products/${companionProduct.slug}`}
                        className="group flex items-center gap-4 rounded-2xl border border-[#20231D]/10 bg-[#F4F1E8]/80 p-3.5 hover:border-[#294B37]/45 transition-colors"
                      >
                        <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#E9E7DC]">
                          <SafeImage
                            src={companionProduct.image}
                            alt={companionProduct.imageAlt}
                            fallbackLabel={companionProduct.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-sm font-display font-semibold text-[#20231D] group-hover:text-[#294B37] transition-colors">
                            <span className="truncate">{companionProduct.name}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                          </div>
                          <p className="text-xs leading-relaxed text-[#20231D]/68 mt-1">
                            {activeGuide.companionNote}
                          </p>
                        </div>
                      </Link>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Forest-Green 4-Step Verification Path */}
            <div
              data-cursor-surface="dark"
              className="lg:col-span-5 rounded-3xl bg-[#294B37] text-[#F4F1E8] p-6 sm:p-8 flex flex-col justify-between gap-7 relative overflow-hidden"
            >
              {/* Subtle botanical drafting arc ornament */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 260"
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 opacity-[0.09]"
                fill="none"
              >
                <circle cx="130" cy="130" r="118" stroke="#F4F1E8" strokeWidth="1.2" />
                <circle
                  cx="130"
                  cy="130"
                  r="86"
                  stroke="#D8C8AE"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>

              <div className="relative z-10 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D8C8AE]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Pre-order verification guide</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F1E8]">
                    Four steps before ordering{' '}
                    <span className="font-editorial italic font-normal text-[#D8C8AE]">
                      {product.capacityLabel}.
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#F4F1E8]/76">
                    We verify technical details directly against the current production batch so
                    your kitchen never relies on online assumptions.
                  </p>
                </div>

                {/* Numbered progression */}
                <ol className="space-y-4">
                  {profile.trialChecklist.map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D8C8AE]/45 bg-[#F4F1E8]/10 text-xs font-semibold text-[#D8C8AE] tabular-nums">
                        {item.step}
                      </span>
                      <div className="space-y-0.5">
                        <p className="font-display text-sm font-semibold text-[#F4F1E8]">
                          {item.title}
                        </p>
                        <p className="text-xs leading-relaxed text-[#F4F1E8]/74">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#F4F1E8]/15 flex flex-wrap items-center gap-3">
                <MagneticControl strength={5}>
                  <Link
                    to={`/contact?product=${product.slug}&type=Sample+request`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1E8] px-5 py-3 text-xs sm:text-sm font-medium text-[#20231D] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Request trial sample</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
                <Link
                  to={`/contact?product=${product.slug}&type=Product+specifications+%26+documentation`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F4F1E8]/35 px-4 py-3 text-xs sm:text-sm font-medium text-[#F4F1E8] hover:border-[#F4F1E8] hover:bg-[#F4F1E8]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request spec sheet</span>
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#20231D]/56">
            Note: Dish examples above are intended for menu evaluation and sample testing. Confirm
            dish temperature, sauce compatibility, and appliance suitability directly with BioPaatra
            prior to service.
          </p>
        </div>
      </section>
    </div>
  );
}
