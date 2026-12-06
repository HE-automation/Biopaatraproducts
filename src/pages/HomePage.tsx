import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SiteHeader } from '../components/SiteHeader';
import { ProductCard } from '../components/ProductCard';
import { EnquiryBanner, SafeImage, SectionLabel } from '../components/EditorialPrimitives';
import {
  BotanicalCornerSprig,
  FibreContourBand,
  PrincipleAtelierIcon,
} from '../components/BotanicalAtelierArt';
import {
  EASE_EDITORIAL,
  EditorialMaskReveal,
  FadeRise,
  MagneticControl,
  MaterialImageReveal,
  ParallaxFrame,
  ScrollKineticRibbon,
  VIEWPORT_ONCE,
} from '../components/MotionPrimitives';
import {
  PRINCIPLES,
  PRODUCTS,
  SOLUTIONS,
  getProductBySlug,
  type ProductCategory,
} from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

type FilterValue = 'all' | ProductCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'round', label: 'Round bowls' },
  { value: 'rectangular', label: 'Rectangular' },
];

const RIBBON_ITEMS = [
  'Round Bowl — 500 ML',
  'Packaging a greener tomorrow',
  'Round Bowl — 750 ML',
  'Considered everyday formats',
  'Rectangular Container — 500 ML',
  'Material transparency',
  'Rectangular Container — 750 ML',
];

export function HomePage() {
  usePageMeta(
    'BioPaatra Products — Packaging a greener tomorrow',
    'Considered everyday food packaging in four lidded formats: 500 ML and 750 ML round bowls and rectangular containers.'
  );

  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);
  const [hoveredSolution, setHoveredSolution] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const activePrinciple = PRINCIPLES[activePrincipleIdx] ?? PRINCIPLES[0];

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      {/* Preserved full-screen hero section — untouched */}
      <HeroSection />

      {/* Compact editorial sticky navigation mounted directly below the hero */}
      <SiteHeader />

      <main>
        {/* 1. First visible section below hero: Our Products */}
        <section
          id="our-products"
          className="relative overflow-hidden py-20 md:py-28 bg-[#F4F1E8] paper-grain"
        >
          <BotanicalCornerSprig
            variant="grain"
            className="hidden lg:block absolute -right-10 -top-6 h-56 w-56 opacity-[0.16]"
          />
          <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#20231D]/10">
              <div className="lg:col-span-6 space-y-4">
                <SectionLabel>Our Products</SectionLabel>
                <EditorialMaskReveal>
                  <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] font-semibold tracking-tight leading-[1.1] text-[#20231D] text-balance">
                    Thoughtfully designed for{' '}
                    <span className="font-editorial italic font-normal text-[#294B37]">
                      everyday use.
                    </span>
                  </h2>
                </EditorialMaskReveal>
              </div>

              <FadeRise
                delay={0.08}
                className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-6"
              >
                <p className="text-base leading-relaxed text-[#20231D]/74 max-w-lg lg:text-right">
                  Our current range brings together four practical lidded formats—500 ML and 750 ML
                  across round bowls and rectangular containers—built for calm presentation and
                  straightforward kitchen planning.
                </p>

                {/* Interactive segmented filter control with sliding active highlight */}
                <div
                  role="tablist"
                  aria-label="Filter products by format"
                  className="inline-flex items-center gap-1 rounded-full bg-[#E9E7DC] p-1 border border-[#20231D]/8"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isSelected = activeFilter === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveFilter(option.value)}
                        className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'text-[#F4F1E8]'
                            : 'text-[#20231D]/75 hover:text-[#20231D]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId={prefersReduced ? undefined : 'home-product-filter-pill'}
                            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-[#294B37]"
                          />
                        )}
                        <span className="relative z-10">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </FadeRise>
            </div>

            {/* Responsive product card grid with smooth filter layout transitions */}
            <motion.div
              layout={!prefersReduced}
              className={`mt-12 grid grid-cols-1 sm:grid-cols-2 ${
                filteredProducts.length > 2 ? 'xl:grid-cols-4' : 'xl:grid-cols-2 max-w-4xl'
              } gap-6`}
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.slug} product={product} index={index} />
                ))}
              </AnimatePresence>
            </motion.div>

            <FadeRise
              delay={0.12}
              className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#20231D]/8 text-sm"
            >
              <p className="text-[#20231D]/65">
                Need exact dimensions, material sheets, or sample units? Specifications are shared
                directly upon enquiry.
              </p>
              <MagneticControl strength={5}>
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 font-medium text-[#294B37] hover:text-[#1E3829] transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="relative">
                    Explore full catalogue
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#294B37] origin-left scale-x-0 transition-transform duration-250 group-hover:scale-x-100"
                    />
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                </Link>
              </MagneticControl>
            </FadeRise>
          </div>
        </section>

        {/* Scroll-scrubbed kinetic editorial ribbon */}
        <ScrollKineticRibbon items={RIBBON_ITEMS} />

        {/* 2. Brand / Approach Statement & Four Principles with Dedicated Visuals per Point */}
        <section className="py-20 md:py-28 bg-[#E9E7DC] border-b border-[#20231D]/10">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              {/* Left: Synchronized Editorial Visual Stage + 4-Point Thumbnail Filmstrip */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                <MaterialImageReveal className="relative flex-1 min-h-[300px] sm:min-h-[360px] rounded-2xl border border-[#20231D]/12 bg-[#D8C8AE]/30">
                  <ParallaxFrame offset={26} className="h-full w-full">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePrinciple.number}
                        initial={prefersReduced ? false : { opacity: 0, scale: 1.035 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                        className="h-full w-full"
                      >
                        <SafeImage
                          src={activePrinciple.image}
                          alt={activePrinciple.imageAlt}
                          fallbackLabel={activePrinciple.title}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </ParallaxFrame>

                  {/* Subtle bottom architectural scrim & active point label */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161914]/75 via-[#161914]/25 to-transparent"
                  />
                  <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3 text-xs font-medium text-[#F4F1E8] tabular-nums">
                    <span className="flex items-center gap-2">
                      <span className="text-[#D8C8AE]">{activePrinciple.number}</span>
                      <span aria-hidden="true" className="opacity-50">
                        ·
                      </span>
                      <span>{activePrinciple.title}</span>
                    </span>
                    <span className="text-[11px] text-[#F4F1E8]/75">
                      {activePrinciple.number} / 0{PRINCIPLES.length}
                    </span>
                  </div>
                </MaterialImageReveal>

                {/* 4-Point Visual Thumbnail Selector */}
                <div
                  role="tablist"
                  aria-label="Inspect approach visual by principle"
                  className="grid grid-cols-4 gap-2.5"
                >
                  {PRINCIPLES.map((principle, idx) => {
                    const isActive = idx === activePrincipleIdx;
                    return (
                      <button
                        key={principle.number}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View image for ${principle.number} ${principle.title}`}
                        onClick={() => setActivePrincipleIdx(idx)}
                        onMouseEnter={() => setActivePrincipleIdx(idx)}
                        className={`group relative rounded-xl p-1 text-left transition-colors cursor-pointer border ${
                          isActive
                            ? 'border-[#294B37] bg-[#FAF8F3]'
                            : 'border-[#20231D]/10 bg-[#F4F1E8]/70 hover:border-[#294B37]/45'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={prefersReduced ? undefined : 'approach-thumb-ring'}
                            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-[#294B37]/80 ring-inset"
                          />
                        )}
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#D8C8AE]/30">
                          <SafeImage
                            src={principle.image}
                            alt={principle.title}
                            fallbackLabel={principle.number}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <span
                          className={`mt-1 block px-1 text-[10px] sm:text-[11px] font-medium truncate tabular-nums ${
                            isActive ? 'text-[#294B37]' : 'text-[#20231D]/65'
                          }`}
                        >
                          {principle.number} {principle.title.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs leading-relaxed text-[#20231D]/65">
                  {activePrinciple.imageCaption}
                </p>
              </div>

              {/* Right: Approach statement + four interactive hover/click-synchronized principles */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div className="space-y-4 pb-8 border-b border-[#20231D]/12">
                  <SectionLabel>Our Approach</SectionLabel>
                  <EditorialMaskReveal>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.14] text-[#20231D] text-balance">
                      A measured path to{' '}
                      <span className="font-editorial italic font-normal text-[#294B37]">
                        considered packaging.
                      </span>
                    </h2>
                  </EditorialMaskReveal>
                  <FadeRise delay={0.08}>
                    <p className="text-base leading-relaxed text-[#20231D]/74">
                      BioPaatra Products focuses on clear, dependable food packaging without
                      overstated claims. We keep our range intentionally focused so food businesses
                      can evaluate real formats, review verified documentation, and standardise
                      daily service with confidence.
                    </p>
                  </FadeRise>
                </div>

                <div className="divide-y divide-[#20231D]/12">
                  {PRINCIPLES.map((principle, idx) => {
                    const isActive = idx === activePrincipleIdx;
                    return (
                      <motion.button
                        key={principle.number}
                        type="button"
                        onClick={() => setActivePrincipleIdx(idx)}
                        onMouseEnter={() => setActivePrincipleIdx(idx)}
                        onFocus={() => setActivePrincipleIdx(idx)}
                        aria-pressed={isActive}
                        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{
                          duration: 0.56,
                          delay: idx * 0.08,
                          ease: EASE_EDITORIAL,
                        }}
                        className={`group w-full text-left -mx-3 px-3 py-5 rounded-xl grid grid-cols-12 gap-4 items-start transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                          isActive
                            ? 'bg-[#F4F1E8] shadow-[0_12px_28px_-20px_rgba(32,35,29,0.22)]'
                            : 'hover:bg-[#F4F1E8]/65'
                        }`}
                      >
                        <div className="col-span-3 sm:col-span-2 flex items-center gap-2.5 pt-0.5">
                          <span className="font-display text-xs font-semibold text-[#294B37] tabular-nums">
                            {principle.number}
                          </span>
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-250 ${
                              isActive
                                ? 'border-[#294B37] bg-[#294B37] text-[#F4F1E8] scale-105'
                                : 'border-[#294B37]/22 bg-[#F4F1E8] text-[#294B37] group-hover:bg-[#294B37] group-hover:text-[#F4F1E8]'
                            }`}
                          >
                            <PrincipleAtelierIcon index={idx} className="h-4 w-4" />
                          </span>
                        </div>
                        <div
                          className={`col-span-9 sm:col-span-10 space-y-1 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive ? 'lg:translate-x-1' : 'lg:group-hover:translate-x-1'
                          }`}
                        >
                          <h3
                            className={`font-display text-base font-semibold transition-colors duration-150 ${
                              isActive
                                ? 'text-[#294B37]'
                                : 'text-[#20231D] group-hover:text-[#294B37]'
                            }`}
                          >
                            {principle.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#20231D]/72">
                            {principle.description}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="pt-6">
                  <MagneticControl strength={5}>
                    <Link
                      to="/sustainability"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                    >
                      <span>Read our sustainability stance</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </Link>
                  </MagneticControl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle fibre-inspired organic contour transition */}
        <FibreContourBand className="bg-[#F4F1E8] pt-6" />

        {/* 3. Interactive Hospitality Solutions Preview with Hover Thumbnail Preview */}
        <section className="relative overflow-hidden py-16 md:py-24 bg-[#F4F1E8]">
          <BotanicalCornerSprig
            variant="eucalyptus"
            className="hidden lg:block absolute -left-10 bottom-6 h-52 w-52 opacity-[0.14] -scale-x-100"
          />
          <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#20231D]/10">
              <div className="space-y-4 max-w-2xl">
                <SectionLabel>Solutions</SectionLabel>
                <EditorialMaskReveal>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.14] text-[#20231D] text-balance">
                    Practical formats across{' '}
                    <span className="font-editorial italic font-normal text-[#294B37]">
                      hospitality workflows.
                    </span>
                  </h2>
                </EditorialMaskReveal>
              </div>
              <MagneticControl strength={5}>
                <Link
                  to="/solutions"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View all solutions</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                </Link>
              </MagneticControl>
            </div>

            <div className="mt-8 divide-y divide-[#20231D]/10">
              {SOLUTIONS.map((solution, idx) => {
                const isActive = hoveredSolution === solution.id;
                const previewProduct = getProductBySlug(solution.recommendedSlugs[0]);
                return (
                  <motion.div
                    key={solution.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.09,
                      ease: EASE_EDITORIAL,
                    }}
                    onMouseEnter={() => setHoveredSolution(solution.id)}
                    onMouseLeave={() => setHoveredSolution(null)}
                    className={`group relative -mx-4 px-4 sm:-mx-6 sm:px-6 py-8 md:py-10 rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center ${
                      isActive
                        ? 'bg-[#E9E7DC] shadow-[0_14px_34px_-24px_rgba(32,35,29,0.28)]'
                        : 'bg-transparent'
                    }`}
                  >
                    <div className="lg:col-span-4 space-y-1.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:translate-x-1.5">
                      <span className="text-xs font-semibold text-[#5B6B55] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#20231D]">
                        <Link
                          to={`/solutions#${solution.id}`}
                          className="transition-colors group-hover:text-[#294B37]"
                        >
                          {solution.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#294B37] font-medium">{solution.subtitle}</p>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="text-sm sm:text-base leading-relaxed text-[#20231D]/74">
                        {solution.summary}
                      </p>
                    </div>

                    {/* Desktop hover thumbnail preview */}
                    <div className="hidden lg:flex lg:col-span-1 justify-center">
                      <AnimatePresence>
                        {isActive && previewProduct && (
                          <motion.div
                            initial={prefersReduced ? false : { opacity: 0, scale: 0.88, y: 6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 4 }}
                            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                            className="h-16 w-20 rounded-xl overflow-hidden border border-[#20231D]/12 shadow-sm bg-[#FAF8F3] shrink-0"
                          >
                            <SafeImage
                              src={previewProduct.image}
                              alt={previewProduct.name}
                              className="h-full w-full object-cover"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2.5">
                      <span className="text-xs text-[#20231D]/55">Relevant formats</span>
                      <div className="flex flex-col items-start lg:items-end gap-2">
                        {solution.recommendedSlugs.map((slug) => {
                          const item = getProductBySlug(slug);
                          if (!item) return null;
                          return (
                            <Link
                              key={slug}
                              to={`/products/${item.slug}`}
                              className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                            >
                              <span>{item.name}</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-1.5" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Forest-Green Enquiry CTA */}
        <EnquiryBanner
          heading="Ready to review current specifications or"
          italicWord="request samples?"
          body="Share your menu formats, approximate volumes, and delivery city. BioPaatra will follow up directly with confirmed technical sheets, pack sizes, and availability."
          primaryCtaLabel="Start a product enquiry"
          primaryCtaTo="/contact"
          secondaryCtaLabel="View FAQs"
          secondaryCtaTo="/faq"
        />
      </main>
    </div>
  );
}
