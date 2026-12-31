import {
  DEMO_NEWS_ARTICLES,
  PARTNER_RECORDS,
  SAMPLE_PLAYERS,
  TOURNAMENT_RECORDS,
} from '../data/sampleData';
import type { DatabaseRepository } from './supabase';
import type {
  NewsArticle,
  PartnerRecord,
  PlayerProfile,
  TournamentRecord,
} from '../types/database';

/**
 * Unified data access boundary running on local demo data for Milestone 1.
 * Components import from here rather than directly from `/data/sampleData.ts`
 * so swapping to a Supabase-backed `DatabaseRepository` requires zero UI refactors.
 */
export const dataService: DatabaseRepository = {
  getRoster(): PlayerProfile[] {
    return SAMPLE_PLAYERS;
  },

  getTournaments(): TournamentRecord[] {
    return TOURNAMENT_RECORDS;
  },

  getNewsArticles(): NewsArticle[] {
    return DEMO_NEWS_ARTICLES;
  },

  getPartners(): PartnerRecord[] {
    return PARTNER_RECORDS;
  },
};
