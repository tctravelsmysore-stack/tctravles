import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { ROUTE_SEO, getFaqSchema, getLandingSchemas, getLocalBusinessSchema } from './data/seoMetadata';
import { LANDING_PAGES } from './data/landingPages';

/** Every public page. The build script uses this for prerendering and the sitemap. */
export const ROUTE_PATHS = Object.keys(ROUTE_SEO);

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
    schemas.push(...getLandingSchemas(landing));
  }

  return {
    appHtml,
    title: meta.title,
    description: meta.description,
    schemas,
  };
}
