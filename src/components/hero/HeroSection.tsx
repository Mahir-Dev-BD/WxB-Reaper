import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { m } from 'motion/react';
import { BRAND_CONFIG } from '../../assets/branding/brandConfig';
import { HERO_BACKDROP_IMAGE, HERO_BACKDROP_SRCSET } from '../../data/sampleData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

interface HeroSectionProps {
  onOpenJoinModal: () => void;
}

export function HeroSection({ onOpenJoinModal }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCompactViewport = useMediaQuery('(max-width: 767px)');
  const [mount3D, setMount3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglLost, setWebglLost] = useState(false);
  const [backdropError, setBackdropError] = useState(false);

  // Use simplified static cinematic fallback on mobile, reduced motion, or lost WebGL context
  const shouldRender3D = !prefersReducedMotion && !isCompactViewport && !webglLost;

  // Defer starting the lazy 3D chunk until after initial paint completes so hero copy & LCP render immediately
  useEffect(() => {
    if (!shouldRender3D) {
      setMount3D(false);
      return;
    }
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setMount3D(true);
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === 'function') {
      const id = idleWindow.requestIdleCallback(activate, { timeout: 600 });
      return () => {
        cancelled = true;
        idleWindow.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(activate, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [shouldRender3D]);

  const fallbackBackdrop = (
    <div className="absolute inset-0 bg-[#070709]" aria-hidden="true">
      {!backdropError ? (
        <img
          src={HERO_BACKDROP_IMAGE}
          srcSet={HERO_BACKDROP_SRCSET}
          sizes="100vw"
          width={1376}
          height={768}
          alt=""
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className="w-full h-full object-cover object-center opacity-70"
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 68% 42%, rgba(200,30,43,0.18), transparent 46%), linear-gradient(160deg, #0c0c12 0%, #070709 65%)',
          }}
        />
      )}
    </div>
  );

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#070709] pt-24 pb-10 sm:pb-14"
    >
      {/* Immediate non-blocking sculptural backdrop shown while 3D scene mounts or on mobile fallback */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-700 ${
          shouldRender3D && sceneReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {fallbackBackdrop}
      </div>

      {/* Lazy-loaded 3D experience on desktop/tablet GPUs (deferred until after initial paint) */}
      {shouldRender3D && mount3D && (
        <div
          className={`absolute inset-0 z-0 transition-opacity duration-700 ${
            sceneReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <WebGLErrorBoundary fallback={fallbackBackdrop}>
            <Suspense fallback={null}>
              <HeroScene3D
                onSceneReady={() => setSceneReady(true)}
                onContextLost={() => setWebglLost(true)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      )}

      {/* Measured contrast scrim so typography achieves high legibility over 3D lighting */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#070709]/92 via-[#070709]/62 to-[#070709]/18"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 z-[1] pointer-events-none bg-gradient-to-t from-[#070709] to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Semantic Content — zero blocking loader */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto py-10 sm:py-16">
        <div className="max-w-2xl">
          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-mono tracking-[0.14em] text-[#A8A8B3] mb-5"
          >
            <span>{BRAND_CONFIG.region}</span>
            <span className="mx-2.5 text-[#C81E2B]" aria-hidden="true">
              /
            </span>
            <span>{BRAND_CONFIG.discipline}</span>
          </m.p>

          <m.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold text-[#F2F2F0] leading-[0.9] tracking-[-0.01em] text-balance"
            style={{ fontSize: 'clamp(3.25rem, 8.8vw, 7.25rem)' }}
          >
            <span className="text-[#C81E2B]">{BRAND_CONFIG.prefixMark}</span>{' '}
            <span>{BRAND_CONFIG.primaryMark}</span>
          </m.h1>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-[#C9C9D2] leading-relaxed max-w-xl"
          >
            A competitive collaboration built on discipline, regional pride, and
            long-term ambition in South Asian PUBG Mobile esports.
          </m.p>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2.5 bg-[#C81E2B] hover:bg-[#DC2634] text-white text-sm font-semibold px-6 py-3.5 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Explore Organisation</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenJoinModal}
              className="inline-flex items-center justify-center border border-white/25 hover:border-white/55 bg-[#0C0C10]/80 hover:bg-[#16161D] text-[#F2F2F0] text-sm font-medium px-6 py-3.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join Our Team
            </button>
          </m.div>
        </div>
      </div>

      {/* Quiet bottom scroll cue aligned to container grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#8E8E9B]">
        <p className="font-mono tracking-[0.06em]">
          <span>Official Website Preview</span>
          <span className="mx-2 text-white/25" aria-hidden="true">
            ·
          </span>
          <span>First Milestone</span>
        </p>
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-[#F2F2F0] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Scroll to explore</span>
          <span aria-hidden="true" className="text-[#C81E2B]">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
