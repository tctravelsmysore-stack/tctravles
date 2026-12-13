import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from './config/siteConfig';
import { AppRoutes } from './routes';
import { trackEvent } from './utils/analytics';

function ScrollAndPageViewTracker() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    trackEvent('page_view', { page_title: document.title });

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AnalyticsLoader() {
  useEffect(() => {
    const id = SITE_CONFIG.ga4MeasurementId;
    if (!id || typeof document === 'undefined') return;
    if (document.getElementById('tc-ga4-script')) return;

    const script = document.createElement('script');
    script.id = 'tc-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);

    const inline = document.createElement('script');
    inline.text = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${id}', { send_page_view: false });`;
    document.head.appendChild(inline);
  }, []);

  return null;
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollAndPageViewTracker />
      <AnalyticsLoader />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
