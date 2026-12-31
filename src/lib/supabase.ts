/**
 * Future Supabase repository boundary (Milestone 2).
 *
 * Milestone 1 runs entirely on clearly labelled local demo data via `dataService.ts`
 * with zero Supabase credentials, no environment variable requirements, and no
 * authentication layer.
 *
 * When Supabase is provisioned in a future milestone:
 * 1. Install `@supabase/supabase-js`.
 * 2. Configure the project URL and public anon key via environment variables.
 * 3. Implement `DatabaseRepository` below and swap the active provider in `dataService.ts`.
 * Never place service role keys in frontend code.
 */

import type {
  NewsArticle,
  PartnerRecord,
  PlayerProfile,
  TournamentRecord,
} from '../types/database';

export interface DatabaseRepository {
  getRoster(): PlayerProfile[];
  getTournaments(): TournamentRecord[];
  getNewsArticles(): NewsArticle[];
  getPartners(): PartnerRecord[];
}

export const BACKEND_INTEGRATION_STATUS = 'local-demo' as const;
