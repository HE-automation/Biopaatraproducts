import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EnquiryBanner, PageIntro, SafeImage } from '../components/EditorialPrimitives';
import { BotanicalCornerSprig, SectorWorkflowDiagram } from '../components/BotanicalAtelierArt';
import {
  EASE_EDITORIAL,
  EditorialMaskReveal,
  FadeRise,
  MagneticControl,
  MaterialImageReveal,
  ProductSpotlightSurface,
  VIEWPORT_ONCE,
} from '../components/MotionPrimitives';
import { PAGE_HEROES, SOLUTIONS, getProductBySlug } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function SolutionsPage() {
  usePageMeta(
    'Solutions — BioPaatra Products',
    'Practical food packaging workflows for restaurants & cafés, cloud kitchens & delivery, and caterers & events.'
  );

  const [activeSector, setActiveSector] = useState(SOLUTIONS[0].id);
  const prefersReduced = useReducedMotion();

  const jumpToSector = (id: string) => {
    setActiveSector(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      <PageIntro
        label="Solutions"
        title="Everyday workflows across"
        italicEmphasis="food hospitality."
        description="Rather than claiming universal tested performance across every dish type, we outline practical ways kitchens structure packaging around our four lidded formats—and invite you to test samples directly with your menu."
        heroImage={PAGE_HEROES.solutions.image}
        heroImageAlt={PAGE_HEROES.solutions.alt}
        actions={
          <MagneticControl strength={5}>
            <Link
              to="/contact?type=Sample+request"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1E8] px-5 py-2.5 text-sm font-medium text-[#20231D] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request evaluation samples</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </MagneticControl>
        }
      />

      {/* Interactive Sector Selector Bar */}
      <div className="bg-[#F4F1E8] border-b border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-4 flex flex-wrap items-center gap-2">
          {SOLUTIONS.map((solution, idx) => {
            const isActive = activeSector === solution.id;
            return (
              <button
                key={solution.id}
                type="button"
                onClick={() => jumpToSector(solution.id)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F4F1E8]'
                    : 'text-[#20231D]/72 hover:text-[#20231D] bg-[#E9E7DC]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'solutions-sector-pill'}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#294B37]"
                  />
                )}
                <span className="relative z-10 tabular-nums">
                  0{idx + 1}. {solution.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sector Sections with Alternating Split-Image Scroll Reveals */}
      <div>
        {SOLUTIONS.map((solution, index) => {
          const isEven = index % 2 === 1;
          const recommendedProducts = solution.recommendedSlugs
            .map((slug) => getProductBySlug(slug))
            .filter((item): item is NonNullable<typeof item> => Boolean(item));

          return (
            <section
              key={solution.id}
              id={solution.id}
              className={`relative overflow-hidden scroll-mt-20 py-16 md:py-24 border-b border-[#20231D]/10 ${
                isEven ? 'bg-[#E9E7DC]' : 'bg-[#F4F1E8]'
              }`}
            >
              <BotanicalCornerSprig
                variant={isEven ? 'eucalyptus' : 'grain'}
                className={`hidden lg:block absolute -bottom-8 h-48 w-48 opacity-[0.13] ${
                  isEven ? '-left-8 -scale-x-100' : '-right-8'
                }`}
              />
              <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="flex items-center gap-3 text-xs font-semibold text-[#5B6B55] tabular-nums">
                      <span>0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>Hospitality workflow</span>
                    </div>

                    <div className="space-y-2">
                      <EditorialMaskReveal>
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#20231D]">
                          {solution.title}
                        </h2>
                      </EditorialMaskReveal>
                      <FadeRise delay={0.06}>
                        <p className="font-editorial italic text-xl text-[#294B37]">
                          {solution.subtitle}
                        </p>
                      </FadeRise>
                    </div>

                    <FadeRise delay={0.1}>
                      <p className="text-base leading-relaxed text-[#20231D]/76">
                        {solution.summary}
                      </p>
                    </FadeRise>

                    <div className="pt-4 border-t border-[#20231D]/10 space-y-3">
                      <h3 className="font-display text-sm font-semibold text-[#20231D]">
                        Workflow considerations
                      </h3>
                      <ul className="space-y-3">
                        {solution.workflowPoints.map((point, pointIdx) => (
                          <motion.li
                            key={point}
                            initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={VIEWPORT_ONCE}
                            transition={{
                              duration: 0.45,
                              delay: pointIdx * 0.07,
                              ease: EASE_EDITORIAL,
                            }}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#20231D]/78"
                          >
                            <Check className="h-4 w-4 text-[#294B37] shrink-0 mt-1" />
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <MagneticControl strength={4}>
                        <Link
                          to="/contact?type=Bulk+%2F+wholesale+enquiry"
                          className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                        >
                          <span>Discuss formats for {solution.title.toLowerCase()}</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </MagneticControl>
                    </div>
                  </div>

                  {/* Linked Product Format Previews with Material Mask & Spotlight */}
                  <div
                    className={`lg:col-span-6 space-y-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <p className="text-xs font-medium text-[#20231D]/60">
                      Formats commonly evaluated for {solution.title.toLowerCase()}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {recommendedProducts.map((product, prodIdx) => (
                        <ProductSpotlightSurface key={product.slug} className="rounded-2xl">
                          <Link
                            to={`/products/${product.slug}`}
                            className="group relative rounded-2xl border border-[#20231D]/10 bg-[#FAF8F3] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#294B37]/45 hover:bg-[#FCFBF8] hover:shadow-[0_22px_44px_-22px_rgba(32,35,29,0.3)] lg:hover:-translate-y-2 flex flex-col h-full"
                          >
                            <div className="p-2 pb-0 bg-[#E9E7DC]">
                              <MaterialImageReveal
                                delay={prodIdx * 0.08}
                                className="aspect-[4/3] rounded-xl bg-[#E9E7DC]"
                              >
                                <SafeImage
                                  src={product.image}
                                  alt={product.imageAlt}
                                  fallbackLabel={product.name}
                                  className="h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.075]"
                                />
                              </MaterialImageReveal>
                            </div>
                            <div className="relative z-20 p-5 flex-1 flex flex-col justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2 text-xs text-[#5B6B55] tabular-nums">
                                  <span>{product.capacityLabel}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{product.lidIncluded}</span>
                                </div>
                                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#20231D] group-hover:text-[#294B37] transition-colors">
                                  {product.name}
                                </h3>
                              </div>
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#294B37]">
                                <span>View format details</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                              </span>
                            </div>
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#294B37] origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                            />
                          </Link>
                        </ProductSpotlightSurface>
                      ))}
                    </div>
                    {/* Conceptual 3-stage editorial workflow diagram for this sector */}
                    <div className="pt-2">
                      <SectorWorkflowDiagram sectorId={solution.id} />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <EnquiryBanner
        heading="Test BioPaatra formats directly with"
        italicWord="your own menu."
        body="Every kitchen handles different temperatures, sauces, and transit times. Contact our team to request current specifications and confirm sample availability before placing an order."
        primaryCtaLabel="Request samples & specs"
        primaryCtaTo="/contact?type=Sample+request"
        secondaryCtaLabel="View full catalogue"
        secondaryCtaTo="/products"
      />
    </div>
  );
}
