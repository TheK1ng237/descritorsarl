import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteChrome } from '@/components/site/SiteChrome';
import { BASE_URL, SOCIAL_IMAGE } from '@/lib/seo';
import '../globals.css';

const aveton = localFont({
  src: '../../../public/fonts/aveton-font/AvetonRegular-MARon.ttf',
  variable: '--font-primary',
  display: 'swap',
});

const ragick = localFont({
  src: '../../../public/fonts/ragick.otf',
  variable: '--font-secondary',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'metadata' });
  const title = t('title');
  const description = t('description');
  const isFr = params.locale === 'fr';
  const url = `${BASE_URL}/${params.locale}`;
  const image = `${BASE_URL}${SOCIAL_IMAGE}`;

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: title,
      template: '%s — Descriptor SARL',
    },
    description,
    applicationName: 'Descriptor SARL',
    manifest: '/favicon_io/site.webmanifest',
    icons: {
      icon: [
        { url: '/favicon_io/favicon.ico' },
        {
          url: '/favicon_io/favicon-16x16.png',
          sizes: '16x16',
          type: 'image/png',
        },
        {
          url: '/favicon_io/favicon-32x32.png',
          sizes: '32x32',
          type: 'image/png',
        },
        {
          url: '/favicon_io/android-chrome-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
      ],
      apple: [
        {
          url: '/favicon_io/apple-touch-icon.png',
          sizes: '180x180',
          type: 'image/png',
        },
      ],
      shortcut: ['/favicon_io/favicon.ico'],
    },
    alternates: {
      canonical: url,
      languages: { fr: `${BASE_URL}/fr`, en: `${BASE_URL}/en` },
    },
    openGraph: {
      type: 'website',
      siteName: 'Descriptor SARL',
      title,
      description,
      locale: isFr ? 'fr_FR' : 'en_US',
      url,
      images: [
        {
          url: image,
          width: 1400,
          height: 933,
          type: 'image/jpeg',
          alt: 'Descriptor SARL',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: image,
          width: 1400,
          height: 933,
          alt: 'Descriptor SARL',
        },
      ],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  if (!routing.locales.includes(locale as 'fr' | 'en')) notFound();

  const messages = await getMessages();
  const a11y = await getTranslations('accessibility');
  const metadata = await getTranslations('metadata');
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Descriptor SARL',
        url: `${BASE_URL}/${locale}`,
        logo: `${BASE_URL}/images/logo-descriptor.png`,
        description: metadata('description'),
        email: 'contact@descriptor-sarl.com',
        telephone: '+237674055596',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Douala',
          addressCountry: 'CM',
        },
      },
      {
        '@type': 'WebSite',
        name: 'Descriptor SARL',
        url: BASE_URL,
        inLanguage: locale,
      },
    ],
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${aveton.variable} ${ragick.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            <a href="#contenu" className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-field bg-primary px-4 py-2 text-sm font-semibold text-white">
              {a11y('skipToContent')}
            </a>
            <SiteChrome header={<SiteHeader />} footer={<SiteFooter />}>
              <div id="contenu">{children}</div>
            </SiteChrome>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
