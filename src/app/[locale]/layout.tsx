import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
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

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const isFr = params.locale === 'fr';
  const title = isFr
    ? 'Descriptor SARL — Agence-conseil web, marketing digital et IA'
    : 'Descriptor SARL — Web, digital marketing and AI consultancy';
  const description = isFr
    ? 'Descriptor SARL accompagne les organisations dans leur visibilité web, leur communication digitale et l’intégration de l’intelligence artificielle dans leurs processus.'
    : 'Descriptor SARL helps organisations with their web presence, digital communication and the integration of artificial intelligence into their processes.';

  return {
    metadataBase: new URL('http://localhost:3000'),
    title: {
      default: title,
      template: isFr ? '%s — Descriptor SARL' : '%s — Descriptor SARL',
    },
    description,
    applicationName: 'Descriptor SARL',
    alternates: {
      canonical: `/${params.locale}`,
      languages: { fr: '/fr', en: '/en' },
    },
    openGraph: {
      type: 'website',
      siteName: 'Descriptor SARL',
      title,
      description,
      locale: isFr ? 'fr_FR' : 'en_US',
      url: `/${params.locale}`,
    },
    twitter: { card: 'summary_large_image', title, description },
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

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${aveton.variable} ${ragick.variable}`}>
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            <a href="#contenu" className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-field bg-primary px-4 py-2 text-sm font-semibold text-white">
              {locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}
            </a>
            <SiteHeader />
            <div id="contenu">{children}</div>
            <SiteFooter />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
