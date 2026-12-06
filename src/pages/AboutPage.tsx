import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  EnquiryBanner,
  PageIntro,
  SafeImage,
  SectionLabel,
} from '../components/EditorialPrimitives';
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
  VIEWPORT_ONCE,
} from '../components/MotionPrimitives';
import { ABOUT_VALUES, PAGE_HEROES, SITE_BRAND } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About — BioPaatra Products',
    'The brand philosophy and values behind BioPaatra Products: Packaging a greener tomorrow with consideration, clarity, and practicality.'
  );

  const prefersReduced = useReducedMotion();

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      <PageIntro
        label="About BioPaatra Products"
        title="Packaging a"
        italicEmphasis="greener tomorrow."
        description="BioPaatra Products is built on a straightforward premise: everyday food packaging should feel calm in the hand, work reliably in real kitchens, and be communicated with complete honesty."
        heroImage={PAGE_HEROES.about.image}
        heroImageAlt={PAGE_HEROES.about.alt}
      />

      {/* Brand Philosophy Storytelling Split with Controlled Parallax */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-[#F4F1E8]">
        <BotanicalCornerSprig
          variant="grain"
          className="hidden lg:block absolute -left-10 -bottom-6 h-52 w-52 opacity-[0.14] -scale-x-100"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <SectionLabel>Brand Philosophy</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-[#20231D]">
                  Fewer distractions. More{' '}
                  <span className="font-editorial italic font-normal text-[#294B37]">
                    useful packaging.
                  </span>
                </h2>
              </EditorialMaskReveal>
              <FadeRise delay={0.08} className="space-y-4 text-base leading-relaxed text-[#20231D]/76">
                <p>
                  Food operators make hundreds of small operational choices every day. Packaging
                  should simplify that work—not complicate it with dozens of overlapping container
                  shapes or vague environmental promises.
                </p>
                <p>
                  Our current collection centres on four essential lidded formats: 500 ML and 750 ML
                  round bowls alongside 500 ML and 750 ML rectangular containers. Each format is
                  presented plainly so restaurants, cafés, cloud kitchens, and caterers can evaluate
                  physical suitability directly before committing.
                </p>
                <p>
                  “Packaging a greener tomorrow” is our long-term orientation: designing with
                  restraint, keeping specifications transparent, and growing responsibly alongside
                  the hospitality businesses we serve.
                </p>
              </FadeRise>
              <div className="pt-2">
                <MagneticControl strength={4}>
                  <Link
                    to="/products"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                  >
                    <span>Explore the four current formats</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <MaterialImageReveal className="flex-1 min-h-[340px] rounded-3xl border border-[#20231D]/10 bg-[#E9E7DC]">
                <ParallaxFrame offset={38} className="h-full w-full">
                  <SafeImage
                    src={SITE_BRAND.editorialTableImage}
                    alt={SITE_BRAND.editorialTableAlt}
                    fallbackLabel="BioPaatra Products"
                    className="h-full w-full object-cover"
                  />
                </ParallaxFrame>
              </MaterialImageReveal>
            </div>
          </div>
        </div>
      </section>

      <FibreContourBand className="bg-[#F4F1E8]" />

      {/* Three Core Values with Animated Hairlines & Interactive Hover Elevation */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-[#E9E7DC] border-y border-[#20231D]/10">
        <BotanicalCornerSprig
          variant="eucalyptus"
          className="hidden lg:block absolute -right-8 -top-6 h-52 w-52 opacity-[0.14]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="max-w-2xl space-y-4 pb-12 border-b border-[#20231D]/12">
            <SectionLabel>Our Values</SectionLabel>
            <EditorialMaskReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#20231D]">
                Guided by three quiet{' '}
                <span className="font-editorial italic font-normal text-[#294B37]">standards.</span>
              </h2>
            </EditorialMaskReveal>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_VALUES.map((value, idx) => (
              <motion.div
                key={value.number}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className="group relative rounded-2xl border border-[#20231D]/10 bg-[#F4F1E8]/65 p-7 space-y-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#FAF8F3] hover:border-[#294B37]/35 hover:shadow-[0_18px_38px_-24px_rgba(32,35,29,0.28)] lg:hover:-translate-y-1.5"
              >
                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-[2px] w-12 bg-[#294B37]/35 transition-all duration-300 group-hover:w-20 group-hover:bg-[#294B37]"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="block font-display text-xs font-semibold text-[#294B37] tabular-nums">
                    {value.number}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#294B37]/20 bg-[#FAF8F3] text-[#294B37] transition-colors duration-200 group-hover:bg-[#294B37] group-hover:text-[#F4F1E8]">
                    <PrincipleAtelierIcon index={idx} className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#20231D] transition-colors duration-200 group-hover:text-[#294B37]">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#20231D]/74">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryBanner
        heading="Speak directly with the"
        italicWord="BioPaatra team."
        body="Whether you are reviewing specifications, requesting sample formats, or exploring recurring supply, we are glad to answer your questions plainly."
        primaryCtaLabel="Contact BioPaatra"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Read FAQs"
        secondaryCtaTo="/faq"
      />
    </div>
  );
}
