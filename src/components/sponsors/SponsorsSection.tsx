import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { dataService } from '../../lib/dataService';

interface SponsorsSectionProps {
  onOpenSponsorModal: () => void;
}

const OPEN_PARTNER_TIERS = [
  { label: 'Title Partner', slot: '01' },
  { label: 'Official Partner', slot: '02' },
  { label: 'Equipment Partner', slot: '03' },
  { label: 'Community Partner', slot: '04' },
] as const;

export function SponsorsSection({ onOpenSponsorModal }: SponsorsSectionProps) {
  const partners = useMemo(() => dataService.getPartners(), []);

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="bg-[#0B0B0F] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="max-w-xl">
            <p className="text-xs font-mono tracking-[0.12em] text-[#C81E2B] mb-3">
              Partners &amp; Sponsors
            </p>
            <h2
              id="partners-heading"
              className="font-display text-4xl sm:text-5xl font-bold text-[#F2F2F0] leading-[0.95] text-balance"
            >
              Commercial Partnerships Open
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A8A8B3] leading-relaxed">
              We do not display fabricated sponsors. Official partnerships with
              brands aligned with South Asian esports will be announced here.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSponsorModal}
            className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#C81E2B] hover:bg-[#C81E2B]/10 text-[#F2F2F0] text-sm font-medium px-6 py-3 transition-colors duration-150 self-start md:self-end cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Sponsorship Enquiry</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {partners.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="h-28 wxb-surface flex items-center justify-center p-6"
              >
                {partner.logoUrl ? (
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    referrerPolicy="no-referrer"
                    className="max-h-10 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <span className="font-display text-xl text-[#F2F2F0]">
                    {partner.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/8 bg-[#0D0D12]">
            {OPEN_PARTNER_TIERS.map((tier) => (
              <div
                key={tier.slot}
                className="h-28 px-6 flex flex-col justify-between py-5"
              >
                <span className="font-mono text-[11px] text-[#7F7F8C] tabular-nums">
                  {tier.slot} · Available
                </span>
                <span className="font-display text-xl font-bold text-[#8F8F9E] tracking-[0.03em]">
                  {tier.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
