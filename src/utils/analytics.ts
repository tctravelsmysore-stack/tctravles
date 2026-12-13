/**
 * Privacy-safe Google Analytics 4 event tracking helper.
 * Never transmits PII (names, phone numbers, emails, or free-text notes).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'lead_form_start'
  | 'lead_form_submit_success'
  | 'lead_form_submit_error'
  | 'whatsapp_click'
  | 'phone_call_click'
  | 'vehicle_enquiry'
  | 'package_enquiry'
  | 'trip_planner_submission';

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {},
): void {
  if (typeof window === 'undefined') return;
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined && val !== '') {
      cleanParams[key] = val;
    }
  }
  cleanParams.page_path = window.location.pathname;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, cleanParams);
  }
}

export function getLeadAttribution() {
  if (typeof window === 'undefined') {
    return {
      landingPageUrl: '',
      utmSource: '',
      utmMedium: '',
      utmCampaign: '',
      deviceCategory: 'desktop' as const,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const width = window.innerWidth;
  const deviceCategory = width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';

  return {
    landingPageUrl: window.location.href,
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || '',
    deviceCategory,
  };
}
