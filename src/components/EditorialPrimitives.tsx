import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  EASE_EDITORIAL,
  EditorialMaskReveal,
  FadeRise,
  MagneticControl,
  ParallaxFrame,
  ScrollScaleIn,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

interface SectionLabelProps {
  children: string;
  light?: boolean;
}

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="inline-flex items-center gap-3">
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: '0% 50%' }}
        className={`h-px w-8 ${light ? 'bg-[#D8C8AE]' : 'bg-[#294B37]/50'}`}
      />
      <span
        className={`text-sm font-medium tracking-tight ${
          light ? 'text-[#D8C8AE]' : 'text-[#294B37]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

interface PageIntroProps {
  label: string;
  title: string;
  italicEmphasis?: string;
  description: string;
  actions?: ReactNode;
  heroImage?: string;
  heroImageAlt?: string;
}

/**
 * Editorial page hero/intro used on inner routes.
 * Renders a full-bleed cinematic parallax image hero with measured contrast scrim
 * when heroImage is provided, or a clean warm-ivory header otherwise.
 */
export function PageIntro({
  label,
  title,
  italicEmphasis,
  description,
  actions,
  heroImage,
  heroImageAlt,
}: PageIntroProps) {
  const prefersReduced = useReducedMotion();

  if (heroImage) {
    return (
      <section
        data-cursor-surface="dark"
        className="relative min-h-[430px] sm:min-h-[490px] lg:min-h-[540px] w-full overflow-hidden bg-[#181B16] border-b border-[#20231D]/15 flex items-end"
      >
        {/* Background parallax hero photograph */}
        <motion.div
          initial={prefersReduced ? false : { scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          className="absolute inset-0"
        >
          <ParallaxFrame offset={34} className="h-full w-full">
            <SafeImage
              src={heroImage}
              alt={heroImageAlt ?? title}
              loading="eager"
              fallbackLabel={label}
              className="h-full w-full object-cover"
            />
          </ParallaxFrame>
        </motion.div>

        {/* Measured multi-stop scrim guaranteeing crisp 4.5:1+ contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161914]/90 via-[#161914]/48 to-[#161914]/22"
        />

        {/* Bottom-anchored editorial content */}
        <div className="relative z-10 w-full mx-auto max-w-[1240px] px-6 md:px-10 pt-24 pb-12 md:pt-28 md:pb-16">
          <SectionLabel light>{label}</SectionLabel>
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <EditorialMaskReveal>
                <h1 className="font-display text-3xl sm:text-4xl md:text-[52px] font-semibold tracking-tight leading-[1.08] text-[#F4F1E8] text-balance">
                  {title}{' '}
                  {italicEmphasis && (
                    <span className="font-editorial italic font-normal text-[#D8C8AE]">
                      {italicEmphasis}
                    </span>
                  )}
                </h1>
              </EditorialMaskReveal>
            </div>
            <FadeRise delay={0.1} className="lg:col-span-5 space-y-5">
              <p className="text-base leading-relaxed text-[#F4F1E8]/86">{description}</p>
              {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
            </FadeRise>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative border-b border-[#20231D]/10 bg-[#F4F1E8] paper-grain">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 pt-14 pb-12 md:pt-20 md:pb-16">
        <SectionLabel>{label}</SectionLabel>
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <EditorialMaskReveal>
              <h1 className="font-display text-3xl sm:text-4xl md:text-[48px] font-semibold tracking-tight leading-[1.1] text-[#20231D] text-balance">
                {title}{' '}
                {italicEmphasis && (
                  <span className="font-editorial italic font-normal text-[#294B37]">
                    {italicEmphasis}
                  </span>
                )}
              </h1>
            </EditorialMaskReveal>
          </div>
          <FadeRise delay={0.1} className="lg:col-span-5 space-y-5">
            <p className="text-base leading-relaxed text-[#20231D]/74">{description}</p>
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </FadeRise>
        </div>
      </div>
    </section>
  );
}

interface EnquiryBannerProps {
  label?: string;
  heading: string;
  italicWord?: string;
  body: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
}

export function EnquiryBanner({
  label = 'Enquire with BioPaatra',
  heading,
  italicWord,
  body,
  primaryCtaLabel = 'Request product specifications',
  primaryCtaTo = '/contact',
  secondaryCtaLabel = 'Browse catalogue',
  secondaryCtaTo = '/products',
}: EnquiryBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#F4F1E8] py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <ScrollScaleIn>
          <div
            data-cursor-surface="dark"
            className="relative overflow-hidden rounded-3xl bg-[#294B37] text-[#F4F1E8] p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_24px_56px_-28px_rgba(32,35,29,0.45)]"
          >
            {/* Delicate botanical hairline accent drawn on scroll */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 220"
              fill="none"
              className="pointer-events-none select-none hidden md:block absolute -right-4 -bottom-6 w-64 h-56 opacity-25"
            >
              <motion.path
                d="M 18 210 C 75 160, 128 110, 232 22"
                stroke="#D8C8AE"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={prefersReduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
              />
              <motion.path
                d="M 105 135 C 98 92, 125 65, 162 68 C 154 102, 134 126, 105 135 Z"
                stroke="#D8C8AE"
                strokeWidth="1.1"
                initial={prefersReduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.9, delay: 0.25, ease: EASE_EDITORIAL }}
              />
              <motion.path
                d="M 148 98 C 176 96, 206 112, 214 140 C 184 142, 160 124, 148 98 Z"
                stroke="#D8C8AE"
                strokeWidth="1.1"
                initial={prefersReduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.9, delay: 0.4, ease: EASE_EDITORIAL }}
              />
            </svg>

            <div className="relative z-10 lg:col-span-7 space-y-4">
              <SectionLabel light>{label}</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-[1.15] text-[#F4F1E8] text-balance">
                  {heading}{' '}
                  {italicWord && (
                    <span className="font-editorial italic font-normal text-[#D8C8AE]">
                      {italicWord}
                    </span>
                  )}
                </h2>
              </EditorialMaskReveal>
              <p className="text-base leading-relaxed text-[#F4F1E8]/82 max-w-xl">{body}</p>
            </div>

            <div className="relative z-10 lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
              <MagneticControl strength={7}>
                <Link
                  to={primaryCtaTo}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1E8] px-6 py-3.5 text-sm font-medium text-[#20231D] transition-all duration-200 hover:bg-[#FFFFFF] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.35)] whitespace-nowrap shrink-0"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                </Link>
              </MagneticControl>
              {secondaryCtaLabel && secondaryCtaTo && (
                <MagneticControl strength={5}>
                  <Link
                    to={secondaryCtaTo}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F4F1E8]/36 px-6 py-3.5 text-sm font-medium text-[#F4F1E8] transition-all duration-200 hover:bg-[#F4F1E8]/14 hover:border-[#F4F1E8]/70 whitespace-nowrap shrink-0"
                  >
                    <span>{secondaryCtaLabel}</span>
                  </Link>
                </MagneticControl>
              )}
            </div>
          </div>
        </ScrollScaleIn>
      </div>
    </section>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'BioPaatra Products',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E9E7DC] to-[#D8C8AE]/50 text-[#294B37] p-8 ${className}`}
      >
        <Leaf className="h-7 w-7 stroke-[1.5]" />
        <span className="font-display text-sm font-medium text-[#20231D]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
