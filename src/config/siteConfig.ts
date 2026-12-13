/**
 * Central administrator configuration for TC Travels.
 * Update contact details, Google Apps Script endpoint, Maps embed URL,
 * and analytics IDs here without modifying page components.
 */

export const SITE_CONFIG = {
  businessName: 'TC Travels',
  legalName: 'TC Travels Mysore',
  tagline: 'Your Journey, Our Responsibility – Explore More with TC Travels',
  location: 'Mysore, Karnataka, India',
  serviceRegions: [
    'Mysore City',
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
   * Optional administrator-provided details. Leave empty until confirmed;
   * the UI never invents street addresses, ratings, or registration numbers.
   */
  streetAddress: '',
  email: '',
  googleMapsEmbedUrl: '',
  googleBusinessProfileUrl: '',
  googleReviewUrl: '',
  /**
   * Canonical production URL used for SEO meta tags, Open Graph, and sitemap.
   * Update VITE_SITE_URL in .env when deploying to your custom domain.
   */
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || 'https://tctravelsmysore.com',
  /**
   * Google Apps Script Web App URL deployed from google-apps-script/Code.gs.
   * Configure via VITE_GOOGLE_SCRIPT_URL in .env.
   */
  googleAppsScriptUrl: (import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined)?.trim() || '',
  /**
   * Optional Google Analytics 4 Measurement ID (e.g., G-XXXXXXXXXX).
   */
  ga4MeasurementId: (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '',
} as const;

export const SOCIAL_AND_SEO_DEFAULTS = {
  ogImagePath: '/images/hero-mysore.webp',
  twitterHandle: '',
};

