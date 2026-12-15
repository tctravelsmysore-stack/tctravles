/**
 * Central administrator configuration for TC Travels.
 * Uses one consistent verified production domain across canonicals,
 * Open Graph tags, sitemap.xml, and robots.txt.
 */

export const DEFAULT_PRODUCTION_SITE_URL = 'https://tctravelsmysore-stack.github.io/tctravles';

/**
 * Paste the Apps Script Web App URL (https://script.google.com/macros/s/.../exec) here.
 * It is public by design: it can only add leads, never read them. Keeping it in the
 * repo means every build (local or GitHub Actions) is connected to the Google Sheet.
 * VITE_GOOGLE_SCRIPT_URL overrides it when set.
 */
export const DEFAULT_GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycby7WhdfIuwj0MXNMHAky6oDZRYaf0uKwg4hs2vMJA0JsN5qyxtFBnR6Nr5NGHTPFYBd/exec';

export const SITE_CONFIG = {
  businessName: 'TC Travels',
  legalName: 'TC Travels Mysuru',
  brandTagline: 'Explore. Experience. Create Memories.',
  supportingTagline: 'Your Journey, Our Responsibility.',
  location: 'Mysore / Mysuru, Karnataka, India',
  serviceRegions: [
    'Mysuru City',
    'Mysore Airport (MYQ)',
    'Bengaluru & Kempegowda Airport (BLR)',
    'Coorg (Kodagu)',
    'Ooty & Coonoor',
    'Wayanad',
    'Chikmagalur',
    'Munnar & Kerala',
    'Kodaikanal',
    'Tirupati',
    'Dharmasthala & Kukke Subramanya',
    'All South India Outstation Routes',
  ],
  phoneDisplay: '+91 9741422544',
  phoneRaw: '9741422544',
  telHref: 'tel:+919741422544',
  whatsappNumberE164: '919741422544',
  whatsappBaseUrl: 'https://wa.me/919741422544',
  /**
   * Administrator-confirmed business details.
   * Keep empty until verified by the business owner; never invent addresses,
   * ratings, or hours.
   */
  streetAddress: '',
  businessHours: '',
  email: '',
  googleMapsEmbedUrl: '',
  googleBusinessProfileUrl: '',
  googleReviewUrl: '',
  /**
   * Canonical production URL used across SEO tags, OG tags, and sitemap.xml.
   */
  siteUrl:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ||
    DEFAULT_PRODUCTION_SITE_URL,
  /**
   * Google Apps Script Web App URL deployed from google-apps-script/Code.gs.
   */
  googleAppsScriptUrl:
    (import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined)?.trim() ||
    DEFAULT_GOOGLE_SCRIPT_URL,
  /**
   * Optional Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX).
   */
  ga4MeasurementId: (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '',
} as const;

/** The address Google should index. Pages are folders, so every path ends in a slash. */
export function canonicalUrl(path: string): string {
  return `${SITE_CONFIG.siteUrl}${path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`}`;
}

export const SOCIAL_AND_SEO_DEFAULTS = {
  ogImagePath: '/images/hero-mysore.webp',
};
