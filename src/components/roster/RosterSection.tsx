import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { dataService } from '../../lib/dataService';
import type { PlayerProfile, PlayerRole } from '../../types/database';
import { PlayerPortraitPlaceholder } from './PlayerPortraitPlaceholder';
import { PlayerProfileModal } from './PlayerProfileModal';

type RoleFilter = 'All' | Extract<PlayerRole, 'IGL' | 'Entry Fragger' | 'Support' | 'Scout / Flex'>;

const ROLE_FILTERS: RoleFilter[] = [
  'All',
  'IGL',
  'Entry Fragger',
  'Support',
  'Scout / Flex',
];

export function RosterSection() {
  const players = useMemo(() => dataService.getRoster(), []);
  const [activeRole, setActiveRole] = useState<RoleFilter>('All');
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerProfile | null>(null);

  const visiblePlayers = useMemo(() => {
    if (activeRole === 'All') return players;
    return players.filter((p) => p.role === activeRole);
  }, [players, activeRole]);

  return (
    <section
      id="roster"
      aria-labelledby="roster-heading"
      className="bg-[#0B0B0F] py-20 sm:py-28 lg:py-32 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Interactive Role Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div className="max-w-xl">
            <p className="text-xs font-mono tracking-[0.12em] text-[#C81E2B] mb-3">
              <span>Featured Roster</span>
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-[#A8A8B3]">Sample Data</span>
            </p>
            <h2
              id="roster-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F2F2F0] leading-[0.95] text-balance"
            >
              PUBG Mobile Division
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A8A8B3] leading-relaxed">
              Placeholder lineup cards demonstrating the database-backed roster
              architecture. Official player identities will be announced after
              trial verification.
            </p>
          </div>

          {/* Interactive role filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter roster by role"
            className="flex flex-wrap items-center gap-1 bg-[#111116] p-1 border border-white/8 self-start lg:self-end"
          >
            {ROLE_FILTERS.map((role) => {
              const isActive = activeRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="roster-tabpanel"
                  onClick={() => setActiveRole(role)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#C81E2B] text-white'
                      : 'text-[#A8A8B3] hover:text-[#F2F2F0]'
                  }`}
                >
                  {role === 'All' ? 'All Roles' : role}
                </button>
              );
            })}
          </div>
        </div>

        {/* Player Cards Grid */}
        <div
          id="roster-tabpanel"
          role="tabpanel"
          aria-label={activeRole === 'All' ? 'All Roles' : activeRole}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {visiblePlayers.map((player) => (
            <article
              key={player.id}
              className="group wxb-surface wxb-surface-hover flex flex-col overflow-hidden"
            >
              {player.portraitUrl ? (
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#0D0D12] border-b border-white/8">
                  <img
                    src={player.portraitUrl}
                    alt={`${player.ign} — ${player.role}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <PlayerPortraitPlaceholder role={player.role} ign={player.ign} />
              )}

              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#A8A8B3]">
                    <span>{player.role}</span>
                    <span className="font-mono text-[#7F7F8C]">
                      {player.countryCode}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-3xl font-bold text-[#F2F2F0] tracking-[0.02em] leading-none">
                    {player.ign}
                  </h3>
                  <p className="mt-2 text-xs text-[#7F7F8C]">
                    <span>{player.country}</span>
                    <span className="mx-1.5 text-white/20" aria-hidden="true">
                      ·
                    </span>
                    <span>Sample slot</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlayer(player)}
                  className="inline-flex items-center justify-between w-full pt-3.5 border-t border-white/8 text-xs font-semibold text-[#F2F2F0] group-hover:text-[#DC2634] transition-colors cursor-pointer"
                >
                  <span>View Profile</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <PlayerProfileModal
        player={selectedPlayer}
        onClose={() => setSelectedPlayer(null)}
      />
    </section>
  );
}
