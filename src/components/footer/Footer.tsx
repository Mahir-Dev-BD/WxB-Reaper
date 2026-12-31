import { BRAND_CONFIG } from '../../assets/branding/brandConfig';
import { BrandWordmark } from '../../assets/branding/BrandWordmark';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Roster', href: '#roster' },
  { label: 'Competitive', href: '#competitive' },
  { label: 'News', href: '#news' },
  { label: 'Join Us', href: '#join' },
] as const;

export function Footer() {
  return (
    <footer
      id="contact"
      aria-label="Footer and contact"
      className="bg-[#060608] border-t border-white/10 pt-16 pb-10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center">
              <BrandWordmark size="md" />
            </a>
            <p className="text-sm text-[#A8A8B3] leading-relaxed max-w-sm">
              {BRAND_CONFIG.discipline} collaboration representing{' '}
              {BRAND_CONFIG.region}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono tracking-[0.1em] text-[#7F7F8C] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C9C9D2]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F2F2F0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels Column */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-mono tracking-[0.1em] text-[#7F7F8C] mb-3">
                Contact
              </h3>
              <p className="text-sm text-[#F2F2F0] font-mono">
                {BRAND_CONFIG.contactEmailPlaceholder}
              </p>
              <p className="mt-1 text-xs text-[#7F7F8C]">
                Placeholder address — official email to be added.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono tracking-[0.1em] text-[#7F7F8C] mb-3">
                Social Channels
              </h3>
              <div className="flex flex-wrap items-center gap-6 text-sm text-[#A8A8B3]">
                <span
                  title={BRAND_CONFIG.socials.facebook.handle}
                  className="inline-flex items-center gap-1.5"
                >
                  <span className="text-[#C9C9D2]">
                    {BRAND_CONFIG.socials.facebook.label}
                  </span>
                  <span className="text-[11px] font-mono text-[#7F7F8C]">
                    (Pending URL)
                  </span>
                </span>
                <span
                  title={BRAND_CONFIG.socials.tiktok.handle}
                  className="inline-flex items-center gap-1.5"
                >
                  <span className="text-[#C9C9D2]">
                    {BRAND_CONFIG.socials.tiktok.label}
                  </span>
                  <span className="text-[11px] font-mono text-[#7F7F8C]">
                    (Pending URL)
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7F7F8C]">
          <p className="tabular-nums">
            © 2026 {BRAND_CONFIG.organisationName}. All rights reserved.
          </p>
          <p className="font-mono">
            {BRAND_CONFIG.region} · {BRAND_CONFIG.discipline}
          </p>
        </div>
      </div>
    </footer>
  );
}
