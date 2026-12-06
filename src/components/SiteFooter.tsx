import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { PRODUCTS, SITE_BRAND } from '../data/siteData';
import { FadeRise } from './MotionPrimitives';
import { BotanicalCornerSprig } from './BotanicalAtelierArt';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#E9E7DC] text-[#20231D] border-t border-[#20231D]/12">
      <BotanicalCornerSprig
        variant="seed"
        className="hidden md:block absolute -right-8 -bottom-8 h-52 w-52 opacity-[0.16]"
      />
      <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10 py-16 md:py-20">
        <FadeRise className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#20231D]/12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="group inline-flex items-center gap-3">
              <img
                src={SITE_BRAND.logoPath}
                alt="BioPaatra Products"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full object-cover border border-[#20231D]/10 transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-display text-lg font-semibold tracking-tight text-[#20231D]">
                {SITE_BRAND.name}
              </span>
            </Link>

            <p className="font-editorial italic text-xl text-[#294B37]">
              “{SITE_BRAND.tagline}”
            </p>

            <p className="text-sm leading-relaxed text-[#20231D]/72 max-w-sm">
              Considered food packaging in four practical lidded formats—500 ML and 750 ML across
              round bowls and rectangular containers. Current specifications and material records
              are shared directly upon enquiry.
            </p>

            <div className="pt-1 flex flex-col gap-2 text-sm text-[#20231D]/82">
              <div className="space-y-0.5">
                <a
                  href={SITE_BRAND.phoneHref}
                  className="group inline-flex items-center gap-2 hover:text-[#294B37] transition-all duration-200 w-fit tabular-nums hover:translate-x-1"
                >
                  <Phone className="h-4 w-4 text-[#294B37] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>{SITE_BRAND.phoneDisplay}</span>
                </a>
                <p className="pl-6 text-xs text-[#20231D]/58">
                  Calls: {SITE_BRAND.phoneHours}
                </p>
              </div>
              <a
                href={`mailto:${SITE_BRAND.email}`}
                className="group inline-flex items-center gap-2 hover:text-[#294B37] transition-all duration-200 w-fit break-all hover:translate-x-1"
              >
                <Mail className="h-4 w-4 text-[#294B37] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span>{SITE_BRAND.email}</span>
              </a>
            </div>
          </div>

          {/* Products column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-[#20231D]">Products</h2>
            <ul className="space-y-2.5 text-sm text-[#20231D]/75">
              <li>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  <span>All formats</span>
                </Link>
              </li>
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1 hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                  >
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold text-[#20231D]">Company</h2>
            <ul className="space-y-2.5 text-sm text-[#20231D]/75">
              <li>
                <Link
                  to="/"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/sustainability"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  Sustainability
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact column */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold text-[#20231D]">Support</h2>
            <ul className="space-y-2.5 text-sm text-[#20231D]/75">
              <li>
                <Link
                  to="/faq"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?type=Catalogue+request"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  Request catalogue
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?type=Product+specifications+%26+documentation"
                  className="inline-block hover:text-[#294B37] transition-all duration-200 hover:translate-x-1"
                >
                  Specifications
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-1 font-medium text-[#294B37] hover:text-[#1E3829] transition-all duration-200 hover:translate-x-1"
                >
                  <span>Contact / Enquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            </ul>
          </div>
        </FadeRise>

        {/* Quiet bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#20231D]/60">
          <p>
            © {year} {SITE_BRAND.name}. All rights reserved.
          </p>
          <p>
            Product dimensions, material sheets, and pricing are confirmed directly by BioPaatra
            upon enquiry.
          </p>
        </div>
      </div>
    </footer>
  );
}
