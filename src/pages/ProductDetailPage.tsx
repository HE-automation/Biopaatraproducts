import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EnquiryBanner, SafeImage, SectionLabel } from '../components/EditorialPrimitives';
import { ProductCard } from '../components/ProductCard';
import { ProductInfographicSuite } from '../components/ProductInfographicSuite';
import { BotanicalCornerSprig, ProductSilhouetteGlyph } from '../components/BotanicalAtelierArt';
import {
  EASE_EDITORIAL,
  EditorialMaskReveal,
  FadeRise,
  MagneticControl,
  MaterialImageReveal,
  ProductSpotlightSurface,
  VIEWPORT_ONCE,
} from '../components/MotionPrimitives';
import {
  PRODUCTS,
  SITE_BRAND,
  getProductBySlug,
  getProductInfographic,
} from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

interface GalleryView {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const prefersReduced = useReducedMotion();
  const [selectedViewIndex, setSelectedViewIndex] = useState(0);

  useEffect(() => {
    setSelectedViewIndex(0);
  }, [slug]);

  usePageMeta(
    product
      ? `${product.name} (${product.lidIncluded}) — BioPaatra Products`
      : 'Product Not Found — BioPaatra Products',
    product
      ? `${product.name}, supplied ${product.lidIncluded.toLowerCase()}. ${product.summary}`
      : 'The requested BioPaatra Products format could not be found.'
  );

  const galleryViews: GalleryView[] = useMemo(() => {
    if (!product) return [];
    const companion = PRODUCTS.find(
      (p) => p.category === product.category && p.slug !== product.slug
    );
    const infographic = getProductInfographic(product.slug);

    const views: GalleryView[] = [
      {
        id: 'primary',
        label: `${product.capacityLabel} studio`,
        caption: `Representative studio view for ${product.name} (${product.lidIncluded.toLowerCase()}). Confirm current physical finish and dimensions with BioPaatra prior to ordering.`,
        src: product.image,
        alt: product.imageAlt,
      },
      {
        id: 'in-service',
        label: 'Menu & service fit',
        caption: infographic.menuFitCaption,
        src: infographic.menuFitImage,
        alt: infographic.menuFitImageAlt,
      },
    ];

    if (companion) {
      views.push({
        id: 'companion',
        label: `Paired ${companion.capacityLabel}`,
        caption: `Visual reference for the paired ${companion.name} (${companion.lidIncluded.toLowerCase()}) in the same ${product.categoryLabel.toLowerCase()} silhouette.`,
        src: companion.image,
        alt: companion.imageAlt,
      });
    }

    views.push({
      id: 'range',
      label: 'Full range',
      caption:
        'Overview of the BioPaatra lidded collection arranged together on natural travertine.',
      src: SITE_BRAND.editorialTableImage,
      alt: SITE_BRAND.editorialTableAlt,
    });

    return views;
  }, [product]);

  if (!product) {
    return (
      <section className="py-24 md:py-32 bg-[#F4F1E8] text-[#20231D]">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 text-center space-y-5">
          <SectionLabel>Catalogue</SectionLabel>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Product format not found
          </h1>
          <p className="text-base text-[#20231D]/72 max-w-md mx-auto">
            Our current catalogue consists of four lidded formats across 500 ML and 750 ML round
            bowls and rectangular containers.
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#294B37] px-6 py-3 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to catalogue</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const activeView = galleryViews[selectedViewIndex] ?? galleryViews[0];
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-[#F4F1E8] text-[#20231D]">
      {/* Breadcrumb + Top Product Overview */}
      <section className="pt-10 pb-16 md:pt-14 md:pb-24 border-b border-[#20231D]/10 paper-grain">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-[#20231D]/62 mb-8"
          >
            <Link to="/products" className="hover:text-[#294B37] transition-colors">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#20231D] font-medium">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Interactive Gallery with Material Reveal & Desktop Spotlight */}
            <div className="lg:col-span-6 space-y-4">
              <ProductSpotlightSurface className="rounded-3xl">
                <MaterialImageReveal className="rounded-3xl border border-[#20231D]/10 bg-[#FAF8F3] aspect-[4/3]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeView.id}
                      initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      className="h-full w-full"
                    >
                      <SafeImage
                        src={activeView.src}
                        alt={activeView.alt}
                        loading="eager"
                        fallbackLabel={product.name}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </MaterialImageReveal>
              </ProductSpotlightSurface>

              {/* Animated Thumbnail Selection */}
              <div
                role="tablist"
                aria-label="Product gallery views"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              >
                {galleryViews.map((view, idx) => {
                  const isActive = idx === selectedViewIndex;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedViewIndex(idx)}
                      className={`group relative rounded-2xl overflow-hidden text-left transition-colors cursor-pointer p-1.5 border ${
                        isActive
                          ? 'border-[#294B37] bg-[#FAF8F3]'
                          : 'border-[#20231D]/10 bg-[#FAF8F3]/70 hover:border-[#294B37]/40'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'detail-gallery-active-ring'}
                          transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[#294B37]/80 ring-inset"
                        />
                      )}
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#E9E7DC]">
                        <SafeImage
                          src={view.src}
                          alt={view.label}
                          fallbackLabel={view.label}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span
                        className={`mt-1.5 block px-1 text-[11px] font-medium truncate ${
                          isActive ? 'text-[#294B37]' : 'text-[#20231D]/68'
                        }`}
                      >
                        {view.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs leading-relaxed text-[#20231D]/58">{activeView.caption}</p>
            </div>

            {/* Right: Core Product Truth & Enquiry CTAs */}
            <div className="lg:col-span-6 space-y-6">
              {/* Zero-pill metadata + architectural silhouette outline */}
              <FadeRise className="flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6B55] tabular-nums">
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.capacityLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.lidIncluded}</span>
                </div>
                <ProductSilhouetteGlyph
                  category={product.category}
                  capacityMl={product.capacityMl}
                  className="h-6 w-10 opacity-85"
                />
              </FadeRise>

              <div className="space-y-2">
                <EditorialMaskReveal>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-[44px] font-semibold tracking-tight leading-[1.1] text-[#20231D]">
                    {product.name}
                  </h1>
                </EditorialMaskReveal>
                <p className="text-xs font-medium text-[#20231D]/58 tabular-nums">
                  Reference: {product.skuPlaceholder}
                </p>
              </div>

              <FadeRise delay={0.08}>
                <p className="text-base leading-relaxed text-[#20231D]/76">
                  {product.detailIntro}
                </p>
              </FadeRise>

              {/* Key Practical Points */}
              <ul className="space-y-3 pt-4 border-t border-[#20231D]/10">
                {product.considerations.map((point, idx) => (
                  <motion.li
                    key={point}
                    initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex items-start gap-3 text-sm text-[#20231D]/80"
                  >
                    <Check className="h-4 w-4 text-[#294B37] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Prominent Enquiry CTAs */}
              <FadeRise delay={0.14} className="pt-4 flex flex-wrap items-center gap-3.5">
                <MagneticControl strength={6}>
                  <Link
                    to={`/contact?product=${product.slug}&type=Product+specifications+%26+documentation`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#294B37] px-6 py-3.5 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Enquire about this format</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
                <MagneticControl strength={4}>
                  <Link
                    to={`/contact?product=${product.slug}&type=Sample+request`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 px-6 py-3.5 text-sm font-medium text-[#20231D] hover:border-[#294B37] hover:text-[#294B37] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Request a sample</span>
                  </Link>
                </MagneticControl>
              </FadeRise>
            </div>
          </div>
        </div>
      </section>

      {/* Elaborate Interactive Product Infographics (Anatomy, Scale, Service Flow & Hospitality Fit) */}
      <ProductInfographicSuite product={product} />

      {/* Honest Specification Table with Staggered Row Reveals */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-[#E9E7DC] border-b border-[#20231D]/10">
        <BotanicalCornerSprig
          variant="eucalyptus"
          className="hidden lg:block absolute -left-8 -bottom-6 h-52 w-52 opacity-[0.15] -scale-x-100"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <SectionLabel>Specifications</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#20231D]">
                  Confirmed details &{' '}
                  <span className="font-editorial italic font-normal text-[#294B37]">
                    documentation.
                  </span>
                </h2>
              </EditorialMaskReveal>
              <p className="text-sm leading-relaxed text-[#20231D]/74">
                We only display confirmed product facts on this page. Technical tolerances, exact
                dimensions, material composition, and regulatory records are issued directly by
                BioPaatra to match the current batch.
              </p>
              <div className="pt-2">
                <MagneticControl strength={4}>
                  <Link
                    to={`/contact?product=${product.slug}&type=Product+specifications+%26+documentation`}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors"
                  >
                    <span>Request current specification sheet</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticControl>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-[#20231D]/12 bg-[#FAF8F3] overflow-hidden">
                <div className="flex items-center justify-between gap-4 px-6 py-3.5 bg-[#F4F1E8]/80 border-b border-[#20231D]/10">
                  <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#5B6B55] tabular-nums">
                    Format Specification Sheet · {product.capacityLabel}
                  </span>
                  <ProductSilhouetteGlyph
                    category={product.category}
                    capacityMl={product.capacityMl}
                    className="h-5 w-8 opacity-80"
                  />
                </div>
                <dl className="divide-y divide-[#20231D]/10">
                  {product.specs.map((row, idx) => (
                    <motion.div
                      key={row.label}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(idx * 0.04, 0.32),
                        ease: EASE_EDITORIAL,
                      }}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 px-6 py-4 transition-colors duration-150 hover:bg-[#F4F1E8]/70"
                    >
                      <dt className="sm:col-span-5 text-sm font-medium text-[#20231D]">
                        {row.label}
                      </dt>
                      <dd
                        className={`sm:col-span-7 text-sm tabular-nums ${
                          row.isUnconfirmed ? 'text-[#5B6B55] italic' : 'text-[#20231D]/82'
                        }`}
                      >
                        {row.value}
                      </dd>
                    </motion.div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Formats in the Range */}
      <section className="py-16 md:py-24 bg-[#F4F1E8]">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#20231D]/10">
            <div className="space-y-3">
              <SectionLabel>Compare the range</SectionLabel>
              <EditorialMaskReveal>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#20231D]">
                  Other lidded formats from BioPaatra
                </h2>
              </EditorialMaskReveal>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#294B37] hover:text-[#1E3829] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all four formats</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProducts.map((item, idx) => (
              <ProductCard key={item.slug} product={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <EnquiryBanner
        heading={`Interested in ${product.name}`}
        italicWord="for your kitchen?"
        body="Tell us your estimated order quantity and delivery city. We will confirm current unit dimensions, pack size, and availability."
        primaryCtaLabel="Enquire now"
        primaryCtaTo={`/contact?product=${product.slug}`}
        secondaryCtaLabel="Read FAQs"
        secondaryCtaTo="/faq"
      />
    </div>
  );
}
