import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EnquiryBanner, PageIntro } from '../components/EditorialPrimitives';
import { ProductCard } from '../components/ProductCard';
import { RangeScaleInfographic } from '../components/ProductInfographicSuite';
import { BotanicalCornerSprig, FibreContourBand } from '../components/BotanicalAtelierArt';
import {
  EASE_EDITORIAL,
  FadeRise,
  MagneticControl,
} from '../components/MotionPrimitives';
import { PAGE_HEROES, PRODUCTS, type ProductCategory } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

type FilterValue = 'all' | ProductCategory;
type SortValue = 'default' | 'asc' | 'desc';

export function ProductsPage() {
  usePageMeta(
    'Product Catalogue — BioPaatra Products',
    'Browse all four lidded BioPaatra Products formats: 500 ML and 750 ML round bowls and rectangular containers.'
  );

  const [category, setCategory] = useState<FilterValue>('all');
  const [sortBy, setSortBy] = useState<SortValue>('default');
  const prefersReduced = useReducedMotion();

  const visibleProducts = useMemo(() => {
    const filtered =
      category === 'all' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === category);

    if (sortBy === 'asc') {
      filtered.sort((a, b) => a.capacityMl - b.capacityMl);
    } else if (sortBy === 'desc') {
      filtered.sort((a, b) => b.capacityMl - a.capacityMl);
    }

    return filtered;
  }, [category, sortBy]);

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      <PageIntro
        label="Product Catalogue"
        title="Four lidded formats,"
        italicEmphasis="kept purposefully clear."
        description="Every container in the current BioPaatra Products range is supplied with a matching lid. Filter by silhouette or sort by capacity, then open any format to view confirmed details and request specifications."
        heroImage={PAGE_HEROES.products.image}
        heroImageAlt={PAGE_HEROES.products.alt}
        actions={
          <>
            <MagneticControl strength={5}>
              <Link
                to="/contact?type=Catalogue+request"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F4F1E8] px-5 py-2.5 text-sm font-medium text-[#20231D] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request catalogue</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>
            <MagneticControl strength={4}>
              <Link
                to="/contact?type=Product+specifications+%26+documentation"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F1E8]/45 px-5 py-2.5 text-sm font-medium text-[#F4F1E8] hover:bg-[#F4F1E8]/14 hover:border-[#F4F1E8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request product details</span>
              </Link>
            </MagneticControl>
          </>
        }
      />

      {/* Catalogue Controls & Grid */}
      <section className="relative overflow-hidden py-14 md:py-20">
        <BotanicalCornerSprig
          variant="grain"
          className="hidden lg:block absolute -right-10 -top-6 h-52 w-52 opacity-[0.14]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#20231D]/10">
            <div
              role="tablist"
              aria-label="Filter catalogue by category"
              className="inline-flex items-center gap-1 rounded-full bg-[#E9E7DC] p-1 border border-[#20231D]/8 self-start"
            >
              {(
                [
                  { value: 'all', label: 'All (4)' },
                  { value: 'round', label: 'Round bowls (2)' },
                  { value: 'rectangular', label: 'Rectangular (2)' },
                ] as const
              ).map((tab) => {
                const isSelected = category === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategory(tab.value)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      isSelected
                        ? 'text-[#F4F1E8]'
                        : 'text-[#20231D]/75 hover:text-[#20231D]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'catalogue-filter-pill'}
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

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <label
                htmlFor="capacity-sort"
                className="text-xs font-medium text-[#20231D]/65 whitespace-nowrap"
              >
                Sort by capacity
              </label>
              <select
                id="capacity-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortValue)}
                className="rounded-full border border-[#20231D]/18 bg-[#FAF8F3] px-4 py-2 text-sm text-[#20231D] focus:border-[#294B37] transition-colors cursor-pointer"
              >
                <option value="default">Standard order</option>
                <option value="asc">500 ML first</option>
                <option value="desc">750 ML first</option>
              </select>
            </div>
          </div>

          {/* Animated Product Grid */}
          <motion.div
            layout={!prefersReduced}
            className={`mt-10 grid grid-cols-1 sm:grid-cols-2 ${
              visibleProducts.length > 2 ? 'lg:grid-cols-4' : 'lg:grid-cols-2 max-w-4xl'
            } gap-6`}
          >
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product, index) => (
                <ProductCard key={product.slug} product={product} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Honest Specification Transparency Note */}
          <FadeRise
            delay={0.1}
            className="mt-14 rounded-2xl border border-[#20231D]/10 bg-[#E9E7DC]/75 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-display text-lg font-semibold text-[#20231D]">
                Pricing, pack sizes & technical sheets
              </h2>
              <p className="text-sm leading-relaxed text-[#20231D]/74">
                BioPaatra does not publish estimated prices, stock levels, or unverified dimensions
                online. Reach out to confirm exact unit dimensions, material composition, minimum
                order quantities, and current availability for your delivery city.
              </p>
            </div>
            <MagneticControl strength={5}>
              <Link
                to="/contact?type=Product+specifications+%26+documentation"
                className="group inline-flex items-center gap-2 rounded-full bg-[#294B37] px-5 py-3 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
              >
                <span>Request product details</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </MagneticControl>
          </FadeRise>
        </div>
      </section>

      <FibreContourBand className="bg-[#F4F1E8]" />

      {/* Interactive 4-SKU Visual Scale & Geometry Infographic */}
      <section className="py-16 md:py-22 bg-[#E9E7DC]/55 border-y border-[#20231D]/10">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <RangeScaleInfographic compactHeader />
        </div>
      </section>

      <EnquiryBanner
        heading="Looking to sample all four"
        italicWord="everyday formats?"
        body="Tell us about your menu and expected monthly usage. Our team will confirm sample availability and share the latest BioPaatra specification pack."
        primaryCtaLabel="Request samples"
        primaryCtaTo="/contact?type=Sample+request"
        secondaryCtaLabel="Explore solutions"
        secondaryCtaTo="/solutions"
      />
    </div>
  );
}
