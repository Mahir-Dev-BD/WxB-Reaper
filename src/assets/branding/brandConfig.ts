/**
 * Centralised branding configuration for WxB Reaper.
 *
 * When official logo artwork is finalised, update `logoAssets` here
 * and `BrandWordmark.tsx` will automatically reflect it across the site
 * without modifying individual layout components.
 */

export const BRAND_CONFIG = {
  organisationName: 'WxB Reaper',
  prefixMark: 'WxB',
  primaryMark: 'REAPER',
  region: 'South Asia',
  discipline: 'PUBG Mobile Esports',
  tagline:
    'Built for competitive discipline. Representing South Asia on the PUBG Mobile stage.',
  contactEmailPlaceholder: 'contact@wxbreaper.example',
  socials: {
    facebook: {
      label: 'Facebook',
      handle: 'Official page link pending',
      href: '#contact',
      isPlaceholder: true,
    },
    tiktok: {
      label: 'TikTok',
      handle: 'Official channel link pending',
      href: '#contact',
      isPlaceholder: true,
    },
  },
  logoAssets: {
    // Drop official SVG/PNG imports or public URLs here when available.
    primaryWordmarkUrl: null as string | null,
    monogramUrl: null as string | null,
    alt: 'WxB Reaper official wordmark',
  },
} as const;
