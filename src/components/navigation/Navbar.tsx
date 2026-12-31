import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { BrandWordmark } from '../../assets/branding/BrandWordmark';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrollState } from '../../hooks/useScrollState';

interface NavbarProps {
  onOpenJoinModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Roster', href: '#roster' },
  { label: 'Competitive', href: '#competitive' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ onOpenJoinModal }: NavbarProps) {
  const isScrolled = useScrollState(36);
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on Escape, resize past lg breakpoint, and lock body scroll while open
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const onBreakpointChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktopMq.addEventListener('change', onBreakpointChange);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktopMq.removeEventListener('change', onBreakpointChange);
    };
  }, [mobileOpen]);

  const handleJoinClick = () => {
    setMobileOpen(false);
    onOpenJoinModal();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          isScrolled || mobileOpen
            ? 'bg-[#070709]/95 border-b border-white/10'
            : 'bg-gradient-to-b from-[#070709]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            className="inline-flex items-center whitespace-nowrap shrink-0 py-1"
            aria-label="WxB Reaper Home"
          >
            <BrandWordmark size="md" />
          </a>

          {/* Zone 2: Clean typographic navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#A8A8B3]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#F2F2F0] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#C81E2B] after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleJoinClick}
              className="hidden sm:inline-flex items-center justify-center bg-[#C81E2B] hover:bg-[#DC2634] text-white text-xs font-semibold tracking-[0.04em] px-4 py-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join Us
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F2F2F0] hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-16 sm:top-[72px] z-30 lg:hidden bg-[#070709] border-t border-white/10 flex flex-col justify-between px-6 py-8 overflow-y-auto"
          >
            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-white/8">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-5 text-[#F2F2F0] hover:text-[#C81E2B] transition-colors"
                >
                  <span className="font-display text-3xl font-bold tracking-[0.02em]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#7F7F8C] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-8 border-t border-white/10">
              <button
                type="button"
                onClick={handleJoinClick}
                className="w-full min-h-[48px] inline-flex items-center justify-center bg-[#C81E2B] hover:bg-[#DC2634] text-white text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer"
              >
                Join Us
              </button>
              <p className="mt-4 text-xs text-[#7F7F8C] font-mono">
                South Asia · PUBG Mobile Esports
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
