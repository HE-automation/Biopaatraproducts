import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EnquiryBanner, PageIntro, SectionLabel } from '../components/EditorialPrimitives';
import { AtelierVesselsSpot, BotanicalCornerSprig } from '../components/BotanicalAtelierArt';
import {
  EASE_EDITORIAL,
  FadeRise,
  MagneticControl,
} from '../components/MotionPrimitives';
import { FAQS, PAGE_HEROES } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

type FaqCategory = 'all' | 'formats' | 'specs' | 'ordering';

const FAQ_CATEGORY_MAP: Record<string, Exclude<FaqCategory, 'all'>> = {
  formats: 'formats',
  samples: 'formats',
  specifications: 'specs',
  materials: 'specs',
  bulk: 'ordering',
  branding: 'ordering',
  delivery: 'ordering',
};

const FAQ_TABS: { value: FaqCategory; label: string }[] = [
  { value: 'all', label: 'All topics' },
  { value: 'formats', label: 'Formats & samples' },
  { value: 'specs', label: 'Specs & materials' },
  { value: 'ordering', label: 'Ordering & branding' },
];

export function FaqPage() {
  usePageMeta(
    'FAQs & Support — BioPaatra Products',
    'Answers on current BioPaatra Products formats, bulk enquiries, samples, specifications, material composition, and custom branding.'
  );

  const [category, setCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  const filteredFaqs = useMemo(() => {
    if (category === 'all') return FAQS;
    return FAQS.filter((item) => FAQ_CATEGORY_MAP[item.id] === category);
  }, [category]);

  const handleCategoryChange = (next: FaqCategory) => {
    setCategory(next);
    const firstMatch =
      next === 'all' ? FAQS[0] : FAQS.find((item) => FAQ_CATEGORY_MAP[item.id] === next);
    setOpenId(firstMatch?.id ?? null);
  };

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      <PageIntro
        label="Support & FAQs"
        title="Clear answers on"
        italicEmphasis="formats and enquiries."
        description="Straightforward responses covering our four lidded containers, technical documentation, sample evaluation, and ordering questions."
        heroImage={PAGE_HEROES.support.image}
        heroImageAlt={PAGE_HEROES.support.alt}
      />

      <section className="relative overflow-hidden py-16 md:py-24 bg-[#F4F1E8]">
        <BotanicalCornerSprig
          variant="eucalyptus"
          className="hidden lg:block absolute -right-10 -top-6 h-52 w-52 opacity-[0.14]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Support Guidance Column */}
            <FadeRise className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <SectionLabel>Direct Support</SectionLabel>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#20231D]">
                Need a specific detail confirmed?
              </h2>
              <p className="text-sm leading-relaxed text-[#20231D]/74">
                Because dimensions, material specifications, lead times, and custom branding options
                must reflect current production records, please reach out directly whenever you need
                formal confirmation.
              </p>
              <div className="pt-2 flex flex-col items-start gap-3">
                <MagneticControl strength={5}>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#294B37] px-5 py-2.5 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors"
                  >
                    <span>Go to enquiry form</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                >
                  <span>Browse the four formats</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="pt-4 border-t border-[#20231D]/10">
                <AtelierVesselsSpot className="opacity-90" />
              </div>
            </FadeRise>

            {/* Right Interactive Category Filter + Smooth Accordion */}
            <div className="lg:col-span-8 space-y-8">
              {/* Interactive Category Indicators */}
              <div
                role="tablist"
                aria-label="Filter FAQs by topic"
                className="inline-flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full bg-[#E9E7DC] p-1 border border-[#20231D]/8"
              >
                {FAQ_TABS.map((tab) => {
                  const isSelected = category === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleCategoryChange(tab.value)}
                      className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'text-[#F4F1E8]'
                          : 'text-[#20231D]/74 hover:text-[#20231D]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'faq-category-pill'}
                          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[#294B37]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Smooth Animated Accordion */}
              <div className="divide-y divide-[#20231D]/12 border-t border-b border-[#20231D]/12">
                {filteredFaqs.map((faq) => {
                  const isOpen = openId === faq.id;
                  const panelId = `faq-panel-${faq.id}`;
                  const buttonId = `faq-button-${faq.id}`;

                  return (
                    <div
                      key={faq.id}
                      className="transition-colors duration-200 hover:bg-[#E9E7DC]/55 -mx-3 px-3 rounded-xl"
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleToggle(faq.id)}
                          className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                        >
                          <span
                            className={`font-display text-lg sm:text-xl font-medium transition-all duration-200 lg:group-hover:translate-x-1 ${
                              isOpen
                                ? 'text-[#294B37]'
                                : 'text-[#20231D] group-hover:text-[#294B37]'
                            }`}
                          >
                            {faq.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 shrink-0 group-hover:scale-105 ${
                              isOpen
                                ? 'border-[#294B37] bg-[#294B37] text-[#F4F1E8]'
                                : 'border-[#20231D]/18 text-[#294B37] group-hover:border-[#294B37] group-hover:bg-[#294B37]/8'
                            }`}
                          >
                            <Plus
                              className={`h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isOpen ? 'rotate-45' : 'rotate-0'
                              }`}
                            />
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#20231D]/76">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryBanner
        heading="Still have a question about"
        italicWord="your order?"
        body="Share your query, preferred format, and delivery location through our enquiry page so the BioPaatra team can respond with current information."
        primaryCtaLabel="Contact our team"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Explore sustainability"
        secondaryCtaTo="/sustainability"
      />
    </div>
  );
}
