import type { PlayerRole } from '../../types/database';

interface PlayerPortraitPlaceholderProps {
  role: PlayerRole;
  ign: string;
}

/**
 * Architectural geometric portrait placeholder.
 * Intentionally non-photographic so sample roster entries are never mistaken
 * for fabricated real-world players.
 */
export function PlayerPortraitPlaceholder({
  role,
  ign,
}: PlayerPortraitPlaceholderProps) {
  return (
    <div
      className="relative w-full aspect-[4/5] bg-[#0D0D12] wxb-portrait-grid overflow-hidden flex items-center justify-center border-b border-white/8"
      aria-hidden="true"
    >
      {/* Subtle diagonal crimson light falloff */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(200,30,43,0.16), transparent 56%), linear-gradient(180deg, rgba(16,16,22,0.1) 0%, rgba(7,7,9,0.88) 100%)',
        }}
      />

      {/* Minimal abstract geometric emblem per player slot */}
      <svg
        viewBox="0 0 240 300"
        className="relative w-full h-full max-w-[240px] max-h-[300px]"
        fill="none"
      >
        {/* Subtle structural frame lines */}
        <line
          x1="28"
          y1="28"
          x2="212"
          y2="28"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <line
          x1="28"
          y1="272"
          x2="212"
          y2="272"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <path
          d="M28 48V28H48M192 28H212V48M28 252V272H48M192 272H212V252"
          stroke="rgba(200,30,43,0.55)"
          strokeWidth="1.25"
        />

        {/* Stylized anonymous geometric silhouette */}
        <polygon
          points="120,68 154,96 146,144 120,162 94,144 86,96"
          fill="#16161E"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.25"
        />
        <polygon
          points="66,248 80,186 120,170 160,186 174,248"
          fill="#13131A"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.25"
        />

        {/* Role-differentiated subtle tactical reticle geometry */}
        {role === 'IGL' && (
          <g stroke="#C81E2B" strokeWidth="1.25" opacity="0.85">
            <polygon points="120,90 138,118 120,142 102,118" fill="none" />
            <line x1="120" y1="80" x2="120" y2="152" opacity="0.45" />
          </g>
        )}
        {role === 'Entry Fragger' && (
          <g stroke="#C81E2B" strokeWidth="1.25" opacity="0.85">
            <line x1="100" y1="108" x2="140" y2="108" />
            <polyline points="104,126 120,114 136,126" fill="none" />
            <polyline points="104,136 120,124 136,136" fill="none" opacity="0.55" />
          </g>
        )}
        {role === 'Support' && (
          <g stroke="#C81E2B" strokeWidth="1.25" opacity="0.85">
            <rect x="104" y="102" width="32" height="32" fill="none" />
            <line x1="120" y1="108" x2="120" y2="128" />
            <line x1="110" y1="118" x2="130" y2="118" />
          </g>
        )}
        {(role === 'Scout / Flex' || role === 'Substitute') && (
          <g stroke="#C81E2B" strokeWidth="1.25" opacity="0.85">
            <circle cx="120" cy="118" r="17" fill="none" />
            <line x1="96" y1="118" x2="144" y2="118" opacity="0.5" />
            <circle cx="120" cy="118" r="3" fill="#C81E2B" />
          </g>
        )}
      </svg>

      {/* Bottom slot mark inside placeholder frame */}
      <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between text-[11px] font-mono text-[#7F7F8C]">
        <span>Portrait Pending</span>
        <span className="tabular-nums">{ign}</span>
      </div>
    </div>
  );
}
