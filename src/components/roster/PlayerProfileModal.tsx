import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { PlayerProfile } from '../../types/database';
import { PlayerPortraitPlaceholder } from './PlayerPortraitPlaceholder';

interface PlayerProfileModalProps {
  player: PlayerProfile | null;
  onClose: () => void;
}

export function PlayerProfileModal({ player, onClose }: PlayerProfileModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!player) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [player, onClose]);

  return (
    <AnimatePresence>
      {player && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="player-modal-title"
        >
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80"
          />

          <m.div
            ref={dialogRef}
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-[#101015] border border-white/15 overflow-hidden max-h-[90svh] flex flex-col md:flex-row focus:outline-none"
          >
            {/* Left Portrait Column */}
            <div className="md:w-[42%] shrink-0 bg-[#0C0C10]">
              {player.portraitUrl ? (
                <img
                  src={player.portraitUrl}
                  alt={`${player.ign} portrait`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover aspect-[4/5]"
                />
              ) : (
                <PlayerPortraitPlaceholder role={player.role} ign={player.ign} />
              )}
            </div>

            {/* Right Profile Metadata Column */}
            <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#C81E2B] tracking-[0.08em]">
                      <span>{player.isSampleData ? 'Sample Profile' : 'Official Player'}</span>
                      <span className="mx-2 text-white/25" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#A8A8B3]">{player.countryCode}</span>
                    </p>
                    <h3
                      id="player-modal-title"
                      className="mt-1.5 font-display text-4xl sm:text-5xl font-extrabold text-[#F2F2F0] tracking-[0.02em] leading-none"
                    >
                      {player.ign}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close player profile"
                    className="inline-flex items-center justify-center w-10 h-10 text-[#A8A8B3] hover:text-[#F2F2F0] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-5 pb-5 border-b border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#A8A8B3]">
                  <span className="text-[#F2F2F0] font-medium">{player.role}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{player.country}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{player.status}</span>
                </div>

                <p className="mt-5 text-sm text-[#C9C9D2] leading-relaxed">
                  {player.bio}
                </p>

                <dl className="mt-6 space-y-3 text-sm border-t border-white/10 pt-5">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#7F7F8C]">Primary Focus</dt>
                    <dd className="text-[#F2F2F0] sm:text-right">{player.playstyleFocus}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#7F7F8C]">Device</dt>
                    <dd className="text-[#A8A8B3] sm:text-right">
                      {player.devicePlaceholder}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#7F7F8C]">Verified Channels</dt>
                    <dd className="text-[#7F7F8C] sm:text-right">
                      Pending official announcement
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#7F7F8C] font-mono">
                  Database-ready record
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#1B1B24] hover:bg-[#262632] text-[#F2F2F0] border border-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
