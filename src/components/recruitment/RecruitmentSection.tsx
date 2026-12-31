import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  RECRUITMENT_BANNER_IMAGE,
  RECRUITMENT_BANNER_SRCSET,
} from '../../data/sampleData';

interface RecruitmentSectionProps {
  onOpenJoinModal: () => void;
}

export function RecruitmentSection({ onOpenJoinModal }: RecruitmentSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="join"
      aria-labelledby="recruitment-heading"
      className="relative bg-[#070709] border-t border-white/8 overflow-hidden"
    >
      {/* Background atmospheric forged steel photography with measured contrast scrim */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {!imgError ? (
          <img
            src={RECRUITMENT_BANNER_IMAGE}
            srcSet={RECRUITMENT_BANNER_SRCSET}
            sizes="100vw"
            width={1376}
            height={768}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-right opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-[#0C0C11]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/88 to-[#070709]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="max-w-2xl">
          <p className="text-xs font-mono tracking-[0.12em] text-[#C81E2B] mb-4">
            Open Recruitment
          </p>
          <h2
            id="recruitment-heading"
            className="font-display font-extrabold text-[#F2F2F0] leading-[0.92] tracking-[0.01em] text-balance"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.25rem)' }}
          >
            JOIN THE RANKS
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#C9C9D2] leading-relaxed max-w-xl">
            WxB Reaper is open to committed PUBG Mobile players, tactical
            coaches, analysts, and creative staff across South Asia ready to
            build something lasting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="inline-flex items-center gap-2.5 bg-[#C81E2B] hover:bg-[#DC2634] text-white text-sm font-semibold px-7 py-3.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Join Us</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <p className="text-xs font-mono text-[#A8A8B3]">
              Players · Coaches · Analysts · Creators
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
