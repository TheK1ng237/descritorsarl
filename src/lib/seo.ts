import type { Metadata } from 'next';

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export function pageMetadata({
  title,
  description,
  pathname,
  locale,
  image,
}: {
  title: string;
  description: string;
  pathname: string;
  locale: 'fr' | 'en';
  image?: string;
}): Metadata {
  const path = pathname === '/' ? '' : pathname;
  const url = `${BASE_URL}/${locale}${path}`;
  const other = locale === 'fr' ? 'en' : 'fr';

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: `${BASE_URL}/fr${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: [other === 'fr' ? 'fr_FR' : 'en_US'],
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
    robots: { index: true, follow: true },
  };
}
