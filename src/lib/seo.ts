import type { Metadata } from 'next';

export const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://descriptor-sarl.com'
).replace(/\/+$/, '');
export const SOCIAL_IMAGE = '/images/equipe-developpeurs.jpg';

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
  locale: string;
  image?: string;
}): Metadata {
  const currentLocale = locale === 'en' ? 'en' : 'fr';
  const path = pathname === '/' ? '' : pathname;
  const url = `${BASE_URL}/${currentLocale}${path}`;
  const other = currentLocale === 'fr' ? 'en' : 'fr';
  const imageUrl = image
    ? image.startsWith('http')
      ? image
      : `${BASE_URL}${image.startsWith('/') ? image : `/${image}`}`
    : `${BASE_URL}${SOCIAL_IMAGE}`;

  return {
    title,
    description,
    applicationName: 'Descriptor SARL',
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
      locale: currentLocale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: [other === 'fr' ? 'fr_FR' : 'en_US'],
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: imageUrl, alt: title }],
    },
    robots: { index: true, follow: true },
  };
}
