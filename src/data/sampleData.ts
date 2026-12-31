import heroArenaDesktop from '../assets/images/hero_arena_backdrop_1798699233392.webp';
import heroArenaMobile from '../assets/images/hero_arena_backdrop_1798699233392-800w.webp';
import newsPartnershipDesktop from '../assets/images/news_partnership_reveal_1798699233938.webp';
import newsPartnershipMobile from '../assets/images/news_partnership_reveal_1798699233938-800w.webp';
import newsQualifierDesktop from '../assets/images/news_south_asia_qualifier_1798699233758.webp';
import newsQualifierMobile from '../assets/images/news_south_asia_qualifier_1798699233758-800w.webp';
import newsTrainingDesktop from '../assets/images/news_training_facility_1798699234119.webp';
import newsTrainingMobile from '../assets/images/news_training_facility_1798699234119-800w.webp';
import recruitmentDesktop from '../assets/images/recruitment_banner_bg_1798699234761.webp';
import recruitmentMobile from '../assets/images/recruitment_banner_bg_1798699234761-800w.webp';
import type {
  NewsArticle,
  PartnerRecord,
  PlayerProfile,
  TournamentRecord,
} from '../types/database';

/**
 * Clearly marked sample and demo content for Milestone 1.
 * No real player identities, fabricated achievements, fake sponsors,
 * founding dates, or invented competitive statistics are included here.
 *
 * Images are ES-imported so Vite emits content-hashed URLs matching index.html
 * preloads (zero duplicate hero downloads and optimal browser caching).
 */

export const HERO_BACKDROP_IMAGE = heroArenaDesktop;
export const HERO_BACKDROP_SRCSET = `${heroArenaMobile} 800w, ${heroArenaDesktop} 1376w`;

export const RECRUITMENT_BANNER_IMAGE = recruitmentDesktop;
export const RECRUITMENT_BANNER_SRCSET = `${recruitmentMobile} 800w, ${recruitmentDesktop} 1376w`;

export const ORGANISATION_PILLARS = [
  {
    index: '01',
    title: 'Competitive Discipline',
    description:
      'Structured preparation, clear role accountability, and methodical review built for high-pressure PUBG Mobile lobbies.',
  },
  {
    index: '02',
    title: 'South Asian Identity',
    description:
      'A unified collaboration dedicated to representing talent from across South Asia with international organisational standards.',
  },
  {
    index: '03',
    title: 'Long-Term Foundation',
    description:
      'Deliberate investment in roster development, community presence, and partner-ready presentation rather than short-term hype.',
  },
] as const;

export const SAMPLE_PLAYERS: PlayerProfile[] = [
  {
    id: 'sample-player-01',
    slug: 'sample-igl-slot',
    ign: 'SLOT_01',
    role: 'IGL',
    country: 'Bangladesh',
    countryCode: 'BD',
    status: 'Sample',
    portraitUrl: null,
    bio: 'Placeholder profile for the In-Game Leader slot. Official player biography, competitive background, and verified portrait will be published through the organisation database once the lineup is confirmed.',
    playstyleFocus: 'Zone planning, late-circle calling, mid-match adjustments',
    devicePlaceholder: 'To be confirmed upon official signing',
    socials: {
      facebook: null,
      tiktok: null,
      instagram: null,
    },
    sortOrder: 1,
    isSampleData: true,
  },
  {
    id: 'sample-player-02',
    slug: 'sample-entry-slot',
    ign: 'SLOT_02',
    role: 'Entry Fragger',
    country: 'Pakistan',
    countryCode: 'PK',
    status: 'Sample',
    portraitUrl: null,
    bio: 'Placeholder profile for the primary Entry Fragger slot. Individual statistics and real player identity are intentionally withheld until official roster announcements.',
    playstyleFocus: 'Opening contact, compound breach timing, close-quarters trades',
    devicePlaceholder: 'To be confirmed upon official signing',
    socials: {
      facebook: null,
      tiktok: null,
      instagram: null,
    },
    sortOrder: 2,
    isSampleData: true,
  },
  {
    id: 'sample-player-03',
    slug: 'sample-support-slot',
    ign: 'SLOT_03',
    role: 'Support',
    country: 'Nepal',
    countryCode: 'NP',
    status: 'Sample',
    portraitUrl: null,
    bio: 'Placeholder profile for the Support slot. Prepared to render database-backed profile records, tournament history, and social links in the next milestone.',
    playstyleFocus: 'Utility coverage, crossfire anchoring, revive protection',
    devicePlaceholder: 'To be confirmed upon official signing',
    socials: {
      facebook: null,
      tiktok: null,
      instagram: null,
    },
    sortOrder: 3,
    isSampleData: true,
  },
  {
    id: 'sample-player-04',
    slug: 'sample-flex-slot',
    ign: 'SLOT_04',
    role: 'Scout / Flex',
    country: 'India',
    countryCode: 'IN',
    status: 'Sample',
    portraitUrl: null,
    bio: 'Placeholder profile for the Scout and Flex slot. Country and role values shown here represent sample regional diversity for preview purposes only.',
    playstyleFocus: 'Rotation scouting, flanking pressure, vehicle control',
    devicePlaceholder: 'To be confirmed upon official signing',
    socials: {
      facebook: null,
      tiktok: null,
      instagram: null,
    },
    sortOrder: 4,
    isSampleData: true,
  },
];

// Intentionally empty — no fabricated tournament results or fake schedules.
export const TOURNAMENT_RECORDS: TournamentRecord[] = [];

// Intentionally empty — no fabricated sponsors or placeholder partner logos.
export const PARTNER_RECORDS: PartnerRecord[] = [];

export const DEMO_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'demo-news-01',
    slug: 'introducing-wxb-reaper-web-foundation',
    title: 'Introducing the WxB Reaper Digital Foundation',
    category: 'Organisation',
    publishedAt: 'Demo Entry',
    summary:
      'A preview announcement illustrating how official organisation statements, visual releases, and collaboration updates will appear on the homepage.',
    body: [
      'This article is demo content created strictly to demonstrate the editorial layout and reading flow for WxB Reaper.',
      'Once the backend publishing workflow is connected in the next milestone, official leadership announcements, brand updates, and collaboration statements will populate this feed directly from the database.',
      'No founding dates, historical milestones, or unverified claims are represented in this preview entry.',
    ],
    thumbnailUrl: newsPartnershipDesktop,
    thumbnailSrcSet: `${newsPartnershipMobile} 800w, ${newsPartnershipDesktop} 1200w`,
    thumbnailAlt:
      'Dark forged titanium and obsidian geometric slabs with thin crimson edge lighting',
    authorLabel: 'Editorial Preview',
    isFeatured: true,
    isDemoContent: true,
  },
  {
    id: 'demo-news-02',
    slug: 'structured-scrims-and-recruitment-framework',
    title: 'Building a Structured Roster Evaluation Process',
    category: 'Roster',
    publishedAt: 'Demo Entry',
    summary:
      'Sample editorial card showcasing how tryout windows, coaching structure, and roster development updates will be communicated.',
    body: [
      'This preview article illustrates secondary story formatting within the WxB Reaper news grid.',
      'Future roster announcements and recruitment notices will detail role requirements, trial schedules, and regional eligibility across South Asia.',
      'All copy in this entry is placeholder demonstration text intended to validate typography, reading comfort, and responsive spacing.',
    ],
    thumbnailUrl: newsTrainingDesktop,
    thumbnailSrcSet: `${newsTrainingMobile} 800w, ${newsTrainingDesktop} 1200w`,
    thumbnailAlt:
      'Minimalist dark charcoal esports training desk beneath an overhead linear light',
    authorLabel: 'Editorial Preview',
    isFeatured: false,
    isDemoContent: true,
  },
  {
    id: 'demo-news-03',
    slug: 'preparing-for-south-asian-competition',
    title: 'Competitive Calendar & Tournament Coverage Format',
    category: 'Competitive',
    publishedAt: 'Demo Entry',
    summary:
      'Example coverage entry demonstrating how upcoming qualifier schedules and verified post-match briefings will be published.',
    body: [
      'This demo card outlines the article template reserved for tournament previews, match-day schedules, and verified post-event summaries.',
      'Real tournament placements, dates, and bracket outcomes will only be published after official participation and verification through the management dashboard.',
    ],
    thumbnailUrl: newsQualifierDesktop,
    thumbnailSrcSet: `${newsQualifierMobile} 800w, ${newsQualifierDesktop} 1200w`,
    thumbnailAlt:
      'Architectural dark concrete esports stage interior with subtle vertical crimson light strips',
    authorLabel: 'Editorial Preview',
    isFeatured: false,
    isDemoContent: true,
  },
];
