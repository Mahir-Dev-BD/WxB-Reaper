import { useMemo, useState } from 'react';
import { Calendar, Trophy } from 'lucide-react';
import { dataService } from '../../lib/dataService';

type LedgerTab = 'results' | 'upcoming';

export function CompetitiveSection() {
  const tournaments = useMemo(() => dataService.getTournaments(), []);
  const [activeTab, setActiveTab] = useState<LedgerTab>('results');

  const filtered = useMemo(() => {
    if (activeTab === 'upcoming') {
      return tournaments.filter(
        (t) => t.status === 'Upcoming' || t.status === 'Ongoing',
      );
    }
    return tournaments.filter((t) => t.status === 'Completed');
  }, [tournaments, activeTab]);

  return (
    <section
      id="competitive"
      aria-labelledby="competitive-heading"
      className="bg-[#070709] py-20 sm:py-28 lg:py-32 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="max-w-xl">
            <p className="text-xs font-mono tracking-[0.12em] text-[#C81E2B] mb-3">
              Competitive
            </p>
            <h2
              id="competitive-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F2F2F0] leading-[0.95] text-balance"
            >
              Tournaments &amp; Results
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A8A8B3] leading-relaxed">
              Verified placements, qualifier schedules, and match records will
              appear here as WxB Reaper enters official competition.
            </p>
          </div>

          {/* Interactive toggle between Results and Upcoming Schedule */}
          <div
            role="tablist"
            aria-label="Competitive record views"
            className="inline-flex items-center gap-1 bg-[#111116] p-1 border border-white/8 self-start md:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'results'}
              aria-controls="competitive-tabpanel"
              onClick={() => setActiveTab('results')}
              className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'results'
                  ? 'bg-[#C81E2B] text-white'
                  : 'text-[#A8A8B3] hover:text-[#F2F2F0]'
              }`}
            >
              Official Results
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upcoming'}
              aria-controls="competitive-tabpanel"
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'upcoming'
                  ? 'bg-[#C81E2B] text-white'
                  : 'text-[#A8A8B3] hover:text-[#F2F2F0]'
              }`}
            >
              Upcoming Schedule
            </button>
          </div>
        </div>

        {/* Structured Tournament Ledger Frame */}
        <div
          id="competitive-tabpanel"
          role="tabpanel"
          aria-label={activeTab === 'results' ? 'Official Results' : 'Upcoming Schedule'}
          className="border border-white/10 bg-[#0D0D12]"
        >
          {/* Desktop Column Schema Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 border-b border-white/10 text-[11px] font-mono tracking-[0.08em] text-[#7F7F8C]">
            <div className="col-span-4">Tournament Name</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Placement</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2 text-right">Result Info</div>
          </div>

          {filtered.length > 0 ? (
            <div className="divide-y divide-white/8">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 py-5 items-center text-sm"
                >
                  <div className="md:col-span-4 font-semibold text-[#F2F2F0]">
                    {item.name}
                    <span className="block text-xs font-normal text-[#7F7F8C] mt-0.5">
                      {item.organizer} · {item.region}
                    </span>
                  </div>
                  <div className="md:col-span-2 text-[#A8A8B3]">{item.status}</div>
                  <div className="md:col-span-2 font-mono text-[#F2F2F0] tabular-nums">
                    {item.placement ?? '—'}
                  </div>
                  <div className="md:col-span-2 font-mono text-xs text-[#A8A8B3] tabular-nums">
                    {item.eventDate}
                  </div>
                  <div className="md:col-span-2 md:text-right text-xs text-[#A8A8B3]">
                    {item.resultSummary}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Polished, Honest Empty State */
            <div className="px-6 py-16 sm:py-20 flex flex-col items-center text-center">
              <div className="w-12 h-12 flex items-center justify-center border border-white/12 bg-[#14141B] text-[#C81E2B] mb-5">
                {activeTab === 'results' ? (
                  <Trophy className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                )}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F0] tracking-[0.01em]">
                {activeTab === 'results'
                  ? 'Competitive Record Opens Soon'
                  : 'No Confirmed Fixtures Listed'}
              </h3>

              <p className="mt-3 text-sm text-[#A8A8B3] max-w-md leading-relaxed">
                {activeTab === 'results'
                  ? 'WxB Reaper is building its competitive history from the ground up. No fabricated placements or placeholder wins are displayed here.'
                  : 'Upcoming qualifier dates and tournament registrations will be published directly once confirmed by event organisers.'}
              </p>

              <p className="mt-6 pt-5 border-t border-white/8 text-xs font-mono text-[#7F7F8C] tabular-nums">
                0 verified entries · Ready for live tournament feed
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
