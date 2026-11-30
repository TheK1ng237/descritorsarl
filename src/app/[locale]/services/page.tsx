import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { pageMetadata } from '@/lib/seo';
import { getPublicServices } from '@/features/api/public';

export const dynamic = 'force-dynamic';

export default async function Services() {
  const t = await getTranslations('services');
  const { records: services, error } = await getPublicServices();
  const serviceImages = [
    '/images/developpement-web.jpg',
    '/images/communication-2.jpg',
    '/images/analyse-digitale.jpg',
  ];

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                Descriptor SARL · Douala
              </p>
              <h1 className="h1 mb-6">{t('title')}</h1>
              <p className="lead">{t('subtitle')}</p>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              {t('photoNote')}
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {services.map((service, index) => (
              <article
                key={service.id}
                className={`grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                }`}
              >
                <IllustrativePhoto
                  src={serviceImages[index % serviceImages.length] ?? '/images/developpement-web.jpg'}
                  alt={service.title}
                  frameClassName={index % 2 ? 'aspect-[4/3]' : 'aspect-[5/4]'}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority={index === 0}
                />
                <div>
                  <h2 className="h2 mb-5">{service.title}</h2>
                  <p className="mb-7 max-w-prose leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                  {service.features.length > 0 && (
                    <ul className="mb-7 space-y-2 border-l-2 border-primary pl-4 text-sm text-ink-muted">
                      {service.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  )}
                  <Link href="/contact" className="link-underline">
                    {t('contactLink')}{' '}
                    <ChevronRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
            {services.length === 0 && (
              <p className="py-8 text-sm text-ink-muted">
                {error ? t('loadError') : t('empty')}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              Africa Digital Campus
            </p>
            <h2 className="h2 mb-5">{t('trainingTitle')}</h2>
            <p className="mb-7 max-w-prose leading-relaxed text-ink-muted">
              {t('trainingDescription')}
            </p>
            <a
              href="https://digitalcampus.africa/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {t('trainingLink')}{' '}
              <ChevronRight size={17} />
            </a>
          </div>
          <IllustrativePhoto
            src="/images/formation-presentiel.jpg"
            alt={t('trainingAlt')}
            caption={t('illustrativePhoto')}
            frameClassName="aspect-[16/9]"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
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
  const t = await getTranslations({ locale: params.locale, namespace: 'services' });

  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/services',
    locale: params.locale,
  });
}
