import { Link } from 'react-router-dom';
import { SITE_BRAND } from '../data/siteData';

/**
 * Preserved full-screen cinematic video hero section mounted directly above
 * the BioPaatra Products below-hero website content on the Home route.
 */
export function HeroSection() {
  return (
    <section className="hero-section relative h-screen w-full overflow-hidden bg-black">
      {/* Background looping video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="/assets/aistudio/gemini_generated_video_8d163bea_01f99893.mp4"
      />

      {/* Floating pill-shaped navbar */}
      <nav
        aria-label="Hero primary navigation"
        className="absolute z-20 px-6 md:px-10 pt-6 top-0 left-0 right-0 flex items-center justify-between gap-4"
      >
        {/* Left pill: Logo + brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 bg-neutral-900/90 backdrop-blur rounded-full pl-3 pr-5 py-2.5 shrink-0"
        >
          <img
            src={SITE_BRAND.logoPath}
            alt="BioPaatra Products"
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-full object-cover shrink-0"
          />
          <span className="text-white text-sm font-normal tracking-tight select-none whitespace-nowrap">
            BioPaatra Products
          </span>
        </Link>

        {/* Center pill: Navigation links (hidden on mobile) */}
        <div className="hidden md:flex items-center gap-1 bg-neutral-900/90 backdrop-blur rounded-full px-3 py-2">
          <Link
            to="/products"
            className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full whitespace-nowrap shrink-0"
          >
            platform
          </Link>
          <Link
            to="/solutions"
            className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full whitespace-nowrap shrink-0"
          >
            solutions
          </Link>
          <Link
            to="/about"
            className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full whitespace-nowrap shrink-0"
          >
            company
          </Link>
          <Link
            to="/faq"
            className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full whitespace-nowrap shrink-0"
          >
            support
          </Link>
        </div>

        {/* Right button */}
        <Link
          to="/contact"
          className="bg-white text-black text-sm font-normal rounded-full px-6 py-3 hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          get started
        </Link>
      </nav>

      {/* Foreground content wrapper */}
      <div className="relative h-full w-full">
        {/* Giant staggered headline words */}
        <h1 className="hero-title absolute text-white font-medium text-[12vw] md:text-[11vw] left-4 md:left-10 top-[18%] select-none pointer-events-none whitespace-nowrap">
          pakaging
        </h1>
        <p
          aria-hidden="true"
          className="hero-title absolute text-white font-medium text-[12vw] md:text-[11vw] right-4 md:right-10 top-[38%] select-none pointer-events-none whitespace-nowrap"
        >
          a greener
        </p>
        <p
          aria-hidden="true"
          className="hero-title absolute text-white font-medium text-[12vw] md:text-[11vw] left-[14%] md:left-[24%] top-[58%] select-none pointer-events-none whitespace-nowrap"
        >
          tomorrow
        </p>

        {/* Bottom gradient overlay */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black" />
      </div>
    </section>
  );
}
