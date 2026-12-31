/**
 * Database-ready TypeScript domain interfaces for WxB Reaper.
 * Designed to map 1:1 to future Supabase PostgreSQL tables and RLS policies.
 */

export type PlayerRole =
  | 'IGL'
  | 'Entry Fragger'
  | 'Support'
  | 'Scout / Flex'
  | 'Substitute';

export type RosterStatus = 'Active' | 'Trial' | 'Inactive' | 'Sample';

export interface PlayerSocials {
  facebook?: string | null;
  tiktok?: string | null;
  instagram?: string | null;
}

export interface PlayerProfile {
  id: string;
  slug: string;
  ign: string;
  role: PlayerRole;
  country: string;
  countryCode: string;
  status: RosterStatus;
  portraitUrl: string | null;
  bio: string;
  playstyleFocus: string;
  devicePlaceholder: string;
  socials: PlayerSocials;
  sortOrder: number;
  isSampleData: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type TournamentStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';

export interface TournamentRecord {
  id: string;
  name: string;
  organizer: string;
  tier: string;
  region: string;
  status: TournamentStatus;
  placement: string | null;
  eventDate: string;
  resultSummary: string;
  officialUrl?: string | null;
  isSampleData: boolean;
}

export type NewsCategory =
  | 'Organisation'
  | 'Roster'
  | 'Competitive'
  | 'Community';

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string;
  summary: string;
  body: string[];
  thumbnailUrl: string;
  thumbnailSrcSet?: string;
  thumbnailAlt: string;
  authorLabel: string;
  isFeatured: boolean;
  isDemoContent: boolean;
}

export type PartnerTier = 'Title' | 'Official' | 'Equipment' | 'Community';

export interface PartnerRecord {
  id: string;
  name: string;
  tier: PartnerTier;
  logoUrl: string | null;
  websiteUrl: string | null;
  description: string;
  isActive: boolean;
}

export interface RecruitmentApplicationDraft {
  ign: string;
  fullName: string;
  email: string;
  country: string;
  preferredRole: string;
  experienceNote: string;
  portfolioOrVodUrl?: string;
}

export interface SponsorEnquiryDraft {
  organisationName: string;
  contactName: string;
  email: string;
  interestArea: 'Title Partnership' | 'Hardware & Gear' | 'Media & Events' | 'General';
  message: string;
}

/** Future Supabase schema mapping reference */
export interface SupabaseTables {
  players: PlayerProfile;
  tournaments: TournamentRecord;
  news_articles: NewsArticle;
  partners: PartnerRecord;
  recruitment_applications: RecruitmentApplicationDraft;
  sponsor_enquiries: SponsorEnquiryDraft;
}
