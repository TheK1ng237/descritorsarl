import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Toutes les routes sauf /api, /_next, les fichiers statiques et les fichiers
  // techniques générés par Next (sitemap.xml, robots.txt).
  matcher: ['/((?!api|_next|sitemap\\.xml|robots\\.txt|.*\\..*).*)'],
};
