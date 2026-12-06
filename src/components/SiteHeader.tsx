import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { SITE_BRAND } from '../data/siteData';
import { EASE_EDITORIAL, EASE_SWIFT, MagneticControl } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Products', to: '/products' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'About', to: '/about' },
  { label: 'Support', to: '/faq' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    if (next !== elevated) setElevated(next);
  });

  const isRouteActive = (to: string) => {
    if (to === '/products') {
      return location.pathname === '/products' || location.pathname.startsWith('/products/');
    }
    return location.pathname === to;
  };

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 border-b ${
        elevated
          ? 'bg-[#F4F1E8]/96 backdrop-blur-md border-[#20231D]/14 shadow-[0_8px_28px_-18px_rgba(32,35,29,0.22)]'
          : 'bg-[#F4F1E8]/90 backdrop-blur-sm border-[#20231D]/10'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 text-[#20231D] whitespace-nowrap shrink-0"
        >
          <img
            src={SITE_BRAND.logoPath}
            alt="BioPaatra Products"
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-full object-cover shrink-0 border border-[#20231D]/10 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-[15px] font-semibold tracking-tight whitespace-nowrap shrink-0">
            {SITE_BRAND.name}
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links with sliding active + hover underline */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`group relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active ? 'text-[#294B37]' : 'text-[#20231D]/72 hover:text-[#20231D]'
                }`}
              >
                <span>{item.label}</span>
                {active ? (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'site-nav-active-line'}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-[#294B37]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] rounded-full bg-[#294B37]/45 origin-left scale-x-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action with magnetic hover + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticControl className="hidden sm:inline-block" strength={5}>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#294B37] px-5 py-2 text-sm font-medium text-[#F4F1E8] transition-colors duration-150 hover:bg-[#1E3829] whitespace-nowrap shrink-0"
            >
              <span>Enquire</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </MagneticControl>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-full text-[#20231D] hover:bg-[#E9E7DC] transition-colors duration-150 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.16, ease: EASE_SWIFT }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -60, opacity: 0 }}
                  transition={{ duration: 0.16, ease: EASE_SWIFT }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel with Staggered Links */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-site-nav"
            initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="md:hidden overflow-hidden border-t border-[#20231D]/10 bg-[#F4F1E8]"
          >
            <nav aria-label="Mobile navigation" className="px-6 py-5 flex flex-col gap-1">
              {[
                { label: 'Home', to: '/' },
                ...NAV_ITEMS,
              ].map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: prefersReduced ? 0 : idx * 0.035,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E9E7DC] text-[#294B37]'
                          : 'text-[#20231D]/82 hover:bg-[#E9E7DC]/60'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-40" />
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.26,
                  delay: prefersReduced ? 0 : 0.22,
                  ease: EASE_EDITORIAL,
                }}
                className="pt-3 mt-2 border-t border-[#20231D]/10"
              >
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#294B37] px-5 py-3 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors"
                >
                  <span>Enquire now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
