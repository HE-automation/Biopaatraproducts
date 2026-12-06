import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Package } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProductItem } from '../data/siteData';
import {
  EASE_EDITORIAL,
  MaterialImageReveal,
  ProductSpotlightSurface,
  VIEWPORT_ONCE,
} from './MotionPrimitives';
import { ProductSilhouetteGlyph } from './BotanicalAtelierArt';

interface ProductCardProps {
  product: ProductItem;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.62,
        delay: Math.min(index * 0.08, 0.28),
        ease: EASE_EDITORIAL,
        layout: { duration: 0.36, ease: EASE_EDITORIAL },
      }}
      className="h-full"
    >
      <ProductSpotlightSurface className="h-full rounded-2xl">
        <article className="group relative flex h-full flex-col rounded-2xl border border-[#20231D]/10 bg-[#FAF8F3] overflow-hidden transition-[border-color,box-shadow,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#294B37]/45 hover:bg-[#FCFBF8] hover:shadow-[0_24px_48px_-24px_rgba(32,35,29,0.32)] lg:hover:-translate-y-2">
          {/* Material-inspired rounded mask reveal + hover zoom & subtle inspect overlay */}
          <Link
            to={`/products/${product.slug}`}
            className="block relative aspect-[4/3] overflow-hidden bg-[#E9E7DC] p-2.5 pb-0"
          >
            <MaterialImageReveal
              delay={Math.min(index * 0.06, 0.24)}
              className="relative h-full w-full rounded-xl bg-[#E9E7DC]"
            >
              {!imgFailed ? (
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.075]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E9E7DC] to-[#D8C8AE]/50 p-6 text-center text-[#294B37]">
                  <Package className="h-8 w-8 stroke-[1.5]" />
                  <span className="font-display text-sm font-medium text-[#20231D]">
                    {product.name}
                  </span>
                </div>
              )}

              {/* Subtle desktop hover scrim + inspect affordance */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:flex items-end justify-between absolute inset-0 bg-gradient-to-t from-[#20231D]/55 via-[#20231D]/10 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F1E8] translate-y-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                  <span>Inspect format</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </MaterialImageReveal>
          </Link>

          <div className="relative z-20 flex flex-1 flex-col p-6">
            {/* Clean unboxed metadata with typographic separators + silhouette outline mark */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5B6B55] tabular-nums transition-colors duration-200 group-hover:text-[#294B37]">
                <span>{product.capacityLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.lidIncluded}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
              </div>
              <ProductSilhouetteGlyph
                category={product.category}
                capacityMl={product.capacityMl}
                className="h-5 w-8 opacity-75 transition-opacity duration-200 group-hover:opacity-100"
              />
            </div>

            <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#20231D]">
              <Link
                to={`/products/${product.slug}`}
                className="transition-colors duration-200 group-hover:text-[#294B37]"
              >
                {product.name}
              </Link>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#20231D]/72 flex-1">
              {product.summary}
            </p>

            <div className="mt-6 pt-4 border-t border-[#20231D]/8 flex items-center justify-between gap-2">
              <Link
                to={`/products/${product.slug}`}
                className="relative inline-flex items-center gap-2 text-sm font-medium text-[#294B37] group-hover:text-[#1E3829] transition-colors duration-150"
              >
                <span className="relative">
                  View details
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#294B37] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" />
              </Link>
              <Link
                to={`/contact?product=${product.slug}`}
                className="text-xs font-medium text-[#20231D]/60 hover:text-[#294B37] transition-colors duration-150 whitespace-nowrap"
              >
                Request specs
              </Link>
            </div>
          </div>

          {/* Animated bottom hairline accent on card hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#294B37] origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </article>
      </ProductSpotlightSurface>
    </motion.div>
  );
}
