import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * Shared BioPaatra easing curves — tactile, composed, physical motion.
 */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_SWIFT = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_ONCE = { once: true, amount: 0.14 } as const;

/**
 * Hook detecting desktop fine-pointer devices so magnetic & spotlight interactions
 * stay strictly desktop-only and never interfere with mobile/touch ergonomics.
 */
export function useFinePointer(): boolean {
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return finePointer;
}

/**
 * Hairline forest-green reading/scroll progress bar docked to the top of the viewport.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-gradient-to-r from-[#294B37] via-[#4A7058] to-[#D8C8AE] pointer-events-none"
    />
  );
}

/**
 * Flowy colored ribbon trail cursor for desktop fine-pointer devices.
 * Renders a tapered, spring-smoothed quadratic curve in BioPaatra's forest, sage,
 * and warm clay tones (adapting to warm ivory & clay on dark surfaces).
 * Automatically idles when stationary, disables on touch devices and reduced motion,
 * and keeps the native cursor completely usable.
 */
export function AmbientCursor() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useFinePointer();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const enabled = isFinePointer && !prefersReduced;

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const TRAIL_LENGTH = 24;
    const points = Array.from({ length: TRAIL_LENGTH }, () => ({ x: -200, y: -200 }));

    let targetX = -200;
    let targetY = -200;
    let initialized = false;
    let isInteractive = false;
    let isDarkSurface = false;
    let opacity = 0;
    let lastMoveTime = 0;
    let rafId: number | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Lead point tracks pointer with silky damping; subsequent points flow smoothly
      points[0].x += (targetX - points[0].x) * 0.42;
      points[0].y += (targetY - points[0].y) * 0.42;

      for (let i = 1; i < TRAIL_LENGTH; i++) {
        const ease = 0.34 - i * 0.004;
        points[i].x += (points[i - 1].x - points[i].x) * Math.max(ease, 0.16);
        points[i].y += (points[i - 1].y - points[i].y) * Math.max(ease, 0.16);
      }

      // Compute total spread of trail to fade gently when stationary
      const dx = points[0].x - points[TRAIL_LENGTH - 1].x;
      const dy = points[0].y - points[TRAIL_LENGTH - 1].y;
      const trailSpan = Math.hypot(dx, dy);
      const idleMs = now - lastMoveTime;

      const targetOpacity = idleMs > 180 && trailSpan < 3 ? 0 : 1;
      opacity += (targetOpacity - opacity) * 0.12;

      if (opacity > 0.01 && trailSpan > 0.5) {
        const head = points[0];
        const tail = points[TRAIL_LENGTH - 1];
        const gradient = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);

        if (isDarkSurface) {
          gradient.addColorStop(0, `rgba(244, 241, 232, ${0.88 * opacity})`);
          gradient.addColorStop(0.45, `rgba(216, 200, 174, ${0.68 * opacity})`);
          gradient.addColorStop(1, 'rgba(113, 131, 106, 0)');
        } else {
          gradient.addColorStop(0, `rgba(41, 75, 55, ${0.82 * opacity})`);
          gradient.addColorStop(0.45, `rgba(113, 131, 106, ${0.62 * opacity})`);
          gradient.addColorStop(0.78, `rgba(216, 200, 174, ${0.38 * opacity})`);
          gradient.addColorStop(1, 'rgba(216, 200, 174, 0)');
        }

        const baseWidth = isInteractive ? 5.2 : 3.6;

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Draw smooth tapered quadratic segments from tail to head
        for (let i = 1; i < TRAIL_LENGTH - 1; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const p2 = points[i + 1];

          const mid1X = (p0.x + p1.x) * 0.5;
          const mid1Y = (p0.y + p1.y) * 0.5;
          const mid2X = (p1.x + p2.x) * 0.5;
          const mid2Y = (p1.y + p2.y) * 0.5;

          const progress = 1 - i / (TRAIL_LENGTH - 1);
          const width = Math.max(0.5, baseWidth * Math.pow(progress, 1.35));

          ctx.beginPath();
          ctx.moveTo(mid1X, mid1Y);
          ctx.quadraticCurveTo(p1.x, p1.y, mid2X, mid2Y);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = width;
          ctx.stroke();
        }
      }

      if (opacity > 0.01 || trailSpan > 0.6 || idleMs < 260) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      lastMoveTime = performance.now();

      if (!initialized) {
        for (let i = 0; i < TRAIL_LENGTH; i++) {
          points[i].x = targetX;
          points[i].y = targetY;
        }
        initialized = true;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        isInteractive = Boolean(
          target.closest('a, button, input, select, textarea, [role="tab"], [role="button"]')
        );
        isDarkSurface = Boolean(
          target.closest('.hero-section, [data-cursor-surface="dark"]')
        );
      }

      ensureLoop();
    };

    const handleLeave = () => {
      lastMoveTime = 0;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}

/**
 * Route-level smooth crossfade + refined vertical settling transition.
 */
interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial line/block reveal using a clean overflow clip so headings emerge gracefully
 * without ever hiding content if reduced motion is enabled.
 */
interface EditorialMaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialMaskReveal({
  children,
  delay = 0,
  className = '',
}: EditorialMaskRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.78, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth fade-and-rise scroll reveal for body copy, rules, and structured rows.
 */
interface FadeRiseProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeRise({
  children,
  delay = 0,
  y = 26,
  className = '',
}: FadeRiseProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.68, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-linked scale & vertical entrance wrapper for featured bands
 * (e.g., forest-green CTA banners or architectural image frames).
 */
interface ScrollScaleInProps {
  children: ReactNode;
  className?: string;
}

export function ScrollScaleIn({ children, className = '' }: ScrollScaleInProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.955, 1]);
  const y = useTransform(smoothProgress, [0, 1], [32, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.75, 1], [0.55, 0.96, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-scrubbed editorial kinetic band that glides horizontally in direct response
 * to vertical page scroll — no jarring auto-marquee, pure tactile scroll response.
 */
interface ScrollKineticRibbonProps {
  items: string[];
}

export function ScrollKineticRibbon({ items }: ScrollKineticRibbonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  const xLeft = useTransform(smooth, [0, 1], ['4%', '-14%']);

  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden border-y border-[#20231D]/10 bg-[#F4F1E8] py-4 select-none"
    >
      <motion.div
        style={prefersReduced ? undefined : { x: xLeft }}
        className="flex items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
            <span
              className={
                idx % 2 === 1
                  ? 'font-editorial italic text-lg sm:text-xl text-[#294B37]'
                  : 'font-display text-sm sm:text-base font-medium tracking-tight text-[#20231D]/72'
              }
            >
              {text}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#294B37]/40" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Signature Interaction 1:
 * Material-inspired image reveal using a smooth molded-contour rounded clip-path mask
 * paired with a subtle physical scale settle.
 */
interface MaterialImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaterialImageReveal({
  children,
  delay = 0,
  className = '',
}: MaterialImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        clipPath: 'inset(12% 0% 0% 0% round 30px)',
        opacity: 0.01,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0% round 14px)',
        opacity: 1,
      }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: EASE_EDITORIAL }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1.1, delay, ease: EASE_EDITORIAL }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Controlled vertical scroll parallax + subtle scale breathing wrapper for editorial photography.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
interface ParallaxFrameProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  offset = 36,
  className = '',
}: ParallaxFrameProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [-offset, offset]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.08, 1.03, 1.0]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {prefersReduced ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div
          style={{ y, scale }}
          className="h-[118%] w-full -mt-[9%] will-change-transform"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

/**
 * Subtle desktop-only magnetic hover feedback wrapper for primary CTAs and key interactive buttons.
 * Uses GPU-composited transforms and immediately resets on pointer leave.
 */
interface MagneticControlProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticControl({
  children,
  strength = 7,
  className = '',
}: MagneticControlProps) {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  const enabled = isFinePointer && !prefersReduced;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * strength * 2);
    y.set(relY * strength * 2);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (!enabled) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.18, ease: EASE_SWIFT }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Signature Interaction 3:
 * Subtle interactive product spotlight responding to pointer movement on desktop.
 * Casts a warm natural daylight sheen + delicate micro-shift on desktop only (no exaggerated 3D tilt).
 */
interface ProductSpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
}

export function ProductSpotlightSurface({
  children,
  className = '',
}: ProductSpotlightSurfaceProps) {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const opacity = useMotionValue(0);

  const smoothOpacity = useSpring(opacity, { stiffness: 220, damping: 26 });

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${pointerX}% ${pointerY}%, rgba(216, 200, 174, 0.32), rgba(41, 75, 55, 0.08) 44%, transparent 72%)`;

  const enabled = isFinePointer && !prefersReduced;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    pointerX.set(px);
    pointerY.set(py);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
    >
      {enabled && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg, opacity: smoothOpacity }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
      {children}
    </div>
  );
}

/**
 * Signature Interaction 2:
 * Scroll-driven SVG botanical journey line connecting the stages of the sustainability story.
 * Smoothly traces an organic botanical stem with subtle leaf nodes as the user scrolls.
 */
interface BotanicalJourneyRailProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function BotanicalJourneyRail({ containerRef }: BotanicalJourneyRailProps) {
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothLength = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const leafOneOpacity = useTransform(smoothLength, [0.08, 0.2], [0.22, 1]);
  const leafTwoOpacity = useTransform(smoothLength, [0.32, 0.45], [0.22, 1]);
  const leafThreeOpacity = useTransform(smoothLength, [0.58, 0.7], [0.22, 1]);
  const leafFourOpacity = useTransform(smoothLength, [0.82, 0.95], [0.22, 1]);

  return (
    <div
      aria-hidden="true"
      className="hidden md:flex justify-center absolute left-0 top-0 bottom-0 w-10 pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 40 600"
        preserveAspectRatio="none"
        className="h-full w-10 overflow-visible"
        fill="none"
      >
        {/* Subtle static guide stem */}
        <path
          d="M 20 8 C 24 115, 16 210, 20 305 C 24 405, 16 500, 20 592"
          stroke="rgba(41, 75, 55, 0.16)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Animated botanical journey stem */}
        <motion.path
          d="M 20 8 C 24 115, 16 210, 20 305 C 24 405, 16 500, 20 592"
          stroke="#294B37"
          strokeWidth="2"
          strokeLinecap="round"
          style={prefersReduced ? undefined : { pathLength: smoothLength }}
        />

        {/* Delicate botanical leaf buds along the four stages */}
        <motion.g style={prefersReduced ? undefined : { opacity: leafOneOpacity }}>
          <path
            d="M 20 68 C 29 64, 33 56, 30 50 C 24 53, 21 60, 20 68 Z"
            fill="#294B37"
            fillOpacity="0.9"
          />
          <circle cx="20" cy="68" r="2.8" fill="#F4F1E8" stroke="#294B37" strokeWidth="1.5" />
        </motion.g>

        <motion.g style={prefersReduced ? undefined : { opacity: leafTwoOpacity }}>
          <path
            d="M 19 224 C 10 220, 6 212, 10 206 C 15 209, 18 216, 19 224 Z"
            fill="#71836A"
            fillOpacity="0.92"
          />
          <circle cx="19" cy="224" r="2.8" fill="#F4F1E8" stroke="#294B37" strokeWidth="1.5" />
        </motion.g>

        <motion.g style={prefersReduced ? undefined : { opacity: leafThreeOpacity }}>
          <path
            d="M 21 386 C 30 382, 34 374, 30 368 C 25 371, 22 378, 21 386 Z"
            fill="#294B37"
            fillOpacity="0.9"
          />
          <circle cx="21" cy="386" r="2.8" fill="#F4F1E8" stroke="#294B37" strokeWidth="1.5" />
        </motion.g>

        <motion.g style={prefersReduced ? undefined : { opacity: leafFourOpacity }}>
          <path
            d="M 20 538 C 11 534, 7 526, 11 520 C 16 523, 19 530, 20 538 Z"
            fill="#71836A"
            fillOpacity="0.92"
          />
          <circle cx="20" cy="538" r="2.8" fill="#F4F1E8" stroke="#294B37" strokeWidth="1.5" />
        </motion.g>
      </svg>
    </div>
  );
}
