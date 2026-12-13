import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { ROUTE_SEO, getFaqSchema, getLocalBusinessSchema } from './data/seoMetadata';
import { LANDING_PAGES } from './data/landingPages';
import { SITE_CONFIG } from './config/siteConfig';

export function renderRoute(routePath: string, baseUrl = '/'): {
  appHtml: string;
  title: string;
  description: string;
  schemas: Record<string, unknown>[];
} {
  const location = baseUrl === '/' ? routePath : `${baseUrl.replace(/\/+$/, '')}${routePath}`;
  const appHtml = renderToString(
    <StaticRouter basename={baseUrl} location={location}>
      <AppRoutes />
    </StaticRouter>,
  );

  const meta = ROUTE_SEO[routePath] ?? ROUTE_SEO['/'];
  const landing = LANDING_PAGES.find((lp) => lp.path === routePath);
  const schemas: Record<string, unknown>[] = [];

  if (routePath === '/') {
    schemas.push(getLocalBusinessSchema(), getFaqSchema());
  } else if (routePath === '/about' || routePath === '/contact') {
    schemas.push(getLocalBusinessSchema());
  } else if (landing) {
    schemas.push(
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.siteUrl}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: landing.breadcrumbLabel,
            item: `${SITE_CONFIG.siteUrl}${landing.path}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: landing.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    );
  }

  return {
    appHtml,
    title: meta.title,
    description: meta.description,
    schemas,
  };
}
