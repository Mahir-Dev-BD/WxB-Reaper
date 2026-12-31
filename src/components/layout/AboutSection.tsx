import { ORGANISATION_PILLARS } from '../../data/sampleData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#070709] py-20 sm:py-28 lg:py-32 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Asymmetric editorial header split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tracking-[0.12em] text-[#C81E2B] mb-4">
              Organisation
            </p>
            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F2F2F0] leading-[0.95] tracking-[-0.01em] text-balance"
            >
              Built for the long game in South Asia.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-7 space-y-6">
            <p className="text-base sm:text-lg text-[#D5D5DC] leading-relaxed max-w-2xl">
              WxB Reaper is a PUBG Mobile esports collaboration focused on
              bringing serious competitive standards, clear identity, and
              disciplined team operations to the South Asian scene.
            </p>
            <p className="text-sm sm:text-base text-[#A8A8B3] leading-relaxed max-w-2xl">
              Rather than chasing noise, the organisation is built step by step:
              defining roster standards, preparing competitive infrastructure,
              and creating a platform worthy of players, supporters, and future
              partners.
            </p>
          </div>
        </div>

        {/* Hairline-divided operational pillars — distinct from card grids */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {ORGANISATION_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-3">
              <p className="font-mono text-xs text-[#7F7F8C] tabular-nums">
                {pillar.index}.
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F2F2F0] tracking-[0.01em]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#A8A8B3] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
