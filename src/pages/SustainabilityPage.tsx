import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EnquiryBanner, PageIntro, SectionLabel } from '../components/EditorialPrimitives';
import { FibreContourBand, LifecycleDecisionDiagram } from '../components/BotanicalAtelierArt';
import {
  BotanicalJourneyRail,
  EASE_EDITORIAL,
  EditorialMaskReveal,
  FadeRise,
  MagneticControl,
  VIEWPORT_ONCE,
} from '../components/MotionPrimitives';
import { PAGE_HEROES, SUSTAINABILITY_PILLARS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function SustainabilityPage() {
  usePageMeta(
    'Sustainability — BioPaatra Products',
    'BioPaatra Products sustainability principles: material transparency, practical design, end-of-life clarity, and evidence-based claims.'
  );

  const journeyContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      <PageIntro
        label="Sustainability"
        title="Credibility begins with"
        italicEmphasis="honest documentation."
        description="Sustainable packaging requires clear facts rather than sweeping headlines. BioPaatra Products focuses on verifiable product specifications, right-sized formats, and transparent conversations about end-of-life realities."
        heroImage={PAGE_HEROES.sustainability.image}
        heroImageAlt={PAGE_HEROES.sustainability.alt}
        actions={
          <MagneticControl strength={5}>
            <Link
              to="/contact?type=Product+specifications+%26+documentation"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1E8] px-5 py-2.5 text-sm font-medium text-[#20231D] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4" />
              <span>Request current product documentation</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </MagneticControl>
        }
      />

      {/* Signature Interaction 2: Scroll-Driven Botanical Journey Connecting the Four Stages */}
      <section className="py-16 md:py-24 bg-[#F4F1E8]">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <SectionLabel>Our Position</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-[#20231D]">
                  Practical discipline over{' '}
                  <span className="font-editorial italic font-normal text-[#294B37]">
                    unverified promises.
                  </span>
                </h2>
              </EditorialMaskReveal>
              <FadeRise delay={0.08}>
                <p className="text-sm leading-relaxed text-[#20231D]/74">
                  Environmental language in food packaging is frequently overstated. We believe
                  procurement teams deserve straight answers about what a container is made of, how
                  it should be used, and what documentation exists to verify it.
                </p>
              </FadeRise>

              {/* Subtle botanical leaf mark */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 42"
                fill="none"
                className="w-28 h-10 opacity-75 pt-2"
              >
                <motion.path
                  d="M 4 36 C 34 28, 72 16, 114 8"
                  stroke="#294B37"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                />
                <motion.path
                  d="M 46 25 C 46 13, 58 8, 69 12 C 64 20, 56 24, 46 25 Z"
                  stroke="#71836A"
                  strokeWidth="1.1"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
                />
                <motion.path
                  d="M 76 16 C 85 18, 94 24, 96 32 C 86 31, 79 25, 76 16 Z"
                  stroke="#294B37"
                  strokeWidth="1.1"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.75, delay: 0.35, ease: EASE_EDITORIAL }}
                />
              </svg>
            </div>

            {/* Right: Scroll-driven botanical stem + sequential principle stages */}
            <div ref={journeyContainerRef} className="lg:col-span-8 relative md:pl-14">
              <BotanicalJourneyRail containerRef={journeyContainerRef} />

              <div className="divide-y divide-[#20231D]/12 border-t border-b border-[#20231D]/12">
                {SUSTAINABILITY_PILLARS.map((pillar, idx) => (
                  <motion.article
                    key={pillar.number}
                    initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.62,
                      delay: idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                    className="group -mx-4 px-4 py-8 md:py-11 rounded-2xl grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 transition-colors duration-250 hover:bg-[#E9E7DC]/70"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-display text-sm font-semibold text-[#294B37] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10 space-y-3 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:translate-x-1.5">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#20231D] transition-colors duration-200 group-hover:text-[#294B37]">
                        {pillar.title}
                      </h3>
                      <p className="text-base leading-relaxed text-[#20231D]/76">{pillar.body}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conceptual Lifecycle & Procurement Decision Diagram (Additive, Explicitly Conceptual) */}
      <FibreContourBand className="bg-[#F4F1E8]" />
      <section className="py-12 md:py-20 bg-[#F4F1E8]">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <LifecycleDecisionDiagram />
        </div>
      </section>

      {/* Editorial Commitment on Unverified Claims */}
      <section className="py-16 md:py-24 bg-[#E9E7DC] border-y border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionLabel>Claim Discipline</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#20231D] text-balance">
                  What we confirm directly rather than claiming loosely online.
                </h2>
              </EditorialMaskReveal>
            </div>

            <FadeRise delay={0.08} className="lg:col-span-7 space-y-6">
              <p className="text-base leading-relaxed text-[#20231D]/76">
                You will not see blanket claims of “100% biodegradable”, “compostable”,
                “plastic-free”, “carbon neutral”, or quantified environmental savings percentages on
                this website unless supported by current, batch-applicable documentation provided by
                BioPaatra.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#20231D]/12">
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#20231D]">
                    Material & compliance records
                  </h3>
                  <p className="text-sm leading-relaxed text-[#20231D]/72">
                    Available material composition details and food-contact documentation are shared
                    upon enquiry so your compliance team can review them firsthand.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#20231D]">
                    Local disposal context
                  </h3>
                  <p className="text-sm leading-relaxed text-[#20231D]/72">
                    End-of-life outcomes depend on local collection and sorting infrastructure. We
                    encourage pairing product sheets with municipal guidance in your city.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <MagneticControl strength={4}>
                  <Link
                    to="/contact?type=Product+specifications+%26+documentation"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                  >
                    <span>Request current product documentation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
              </div>
            </FadeRise>
          </div>
        </div>
      </section>

      <EnquiryBanner
        heading="Need current product documentation for"
        italicWord="procurement review?"
        body="Contact BioPaatra Products directly to request the latest material information, product specifications, and compliance records available for our four formats."
        primaryCtaLabel="Request documentation"
        primaryCtaTo="/contact?type=Product+specifications+%26+documentation"
        secondaryCtaLabel="View product formats"
        secondaryCtaTo="/products"
      />
    </div>
  );
}
