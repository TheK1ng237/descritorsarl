import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/seo';

const pages = ['', '/about', '/services', '/projects', '/blog', '/contact'];
const locales = ['fr', 'en'];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}${page}`,
      changeFrequency: page === '' ? 'weekly' as const : 'monthly' as const,
      priority: page === '' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alternateLocale) => [
            alternateLocale,
            `${BASE_URL}/${alternateLocale}${page}`,
          ]),
        ),
      },
    })),
  );
}
