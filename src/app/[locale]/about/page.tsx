import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ChevronRight } from 'lucide-react';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { pageMetadata } from '@/lib/seo';

export default async function About() {
  const t = await getTranslations('about');

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                {t('eyebrow')}
              </p>
              <h1 className="h1 mb-6">{t('title')}</h1>
              <p className="lead mb-6">{t('content')}</p>
              <p className="max-w-prose leading-relaxed text-ink-muted">
                {t('founding')}
              </p>
            </div>
            <IllustrativePhoto
              src="/images/reunion-equipe.jpg"
              alt={t('photoAlt')}
              caption={t('illustrativePhoto')}
              frameClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>

          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:grid-cols-3 lg:gap-12">
            <div>
              <h2 className="h3 mb-4">
                {t('adviceTitle')}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {t('adviceDescription')}
              </p>
            </div>

            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-10">
              <h2 className="h3 mb-4">
                {t('areasTitle')}
              </h2>
              <ul className="space-y-4 text-sm text-ink-muted">
                <li className="flex gap-3">
                  <span className="font-mono font-bold text-primary">
                    {t('webLabel')}
                  </span>
                  {t('webDescription')}
                </li>
                <li className="flex gap-3">
                  <span className="font-mono font-bold text-primary">
                    {t('communicationLabel')}
                  </span>
                  {t('communicationDescription')}
                </li>
                <li className="flex gap-3">
                  <span className="font-mono font-bold text-primary">
                    {t('aiLabel')}
                  </span>
                  {t('aiDescription')}
                </li>
              </ul>
            </div>

            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-10">
              <IllustrativePhoto
                src="/images/formation.jpg"
                alt={t('campusAlt')}
                frameClassName="mb-5 aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
              <h2 className="h3 mb-4">Africa Digital Campus</h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {t('campusDescription')}
              </p>
              <a
                href="https://digitalcampus.africa/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-4 inline-flex"
              >
                {t('campusLink')}{' '}
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'about' });

  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/about',
    locale: params.locale,
  });
}
