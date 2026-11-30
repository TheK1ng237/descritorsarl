import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { pageMetadata } from '@/lib/seo';
import { getPublicReferences, getPublicServices } from '@/features/api/public';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const t = await getTranslations('home');
  const cta = await getTranslations('cta');
  const nav = await getTranslations('nav');
  const [serviceResult, referenceResult] = await Promise.all([
    getPublicServices(),
    getPublicReferences(),
  ]);
  const departments = serviceResult.records;

  return (
    <main>
      <section className="border-b border-line">
        <div className="shell grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {t('eyebrow')}
            </p>
            <h1 className="h1 mb-6">{t('heroTitle')}</h1>
            <p className="lead mb-8">{t('heroDescription')}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-primary">
                {nav('services')}
              </Link>
              <Link href="/contact" className="btn btn-outline">
                {cta('primary')}
              </Link>
            </div>
            <p className="mt-8 border-l-2 border-primary pl-4 text-sm text-ink-muted">
              {t('heroSupport')}
            </p>
          </div>

          <IllustrativePhoto
            src="/images/equipe-developpeurs.jpg"
            alt={t('heroPhotoAlt')}
            caption={t('heroPhotoCaption')}
            frameClassName="aspect-[4/3] lg:aspect-[5/6]"
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <h2 className="h2 max-w-3xl">{t('areasTitle')}</h2>
            <p className="text-base leading-relaxed text-ink-muted">
              {t('areasDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-3">
            {departments.map((department, index) => (
              <article key={department.id}>
                <IllustrativePhoto
                  src={[
                    '/images/developpement-web.jpg',
                    '/images/communication-1.jpg',
                    '/images/analyse-digitale.jpg',
                  ][index % 3] ?? '/images/developpement-web.jpg'}
                  alt={department.title}
                  frameClassName="aspect-[5/4]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <h3 className="h3 mb-3 mt-5">{department.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                  {department.description}
                </p>
              </article>
            ))}
            {departments.length === 0 && (
              <p className="text-sm text-ink-muted md:col-span-3">
                {serviceResult.error ? t('resourceError') : t('resourceEmpty')}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-surface">
        <div className="shell grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              Africa Digital Campus
            </p>
            <h2 className="h2 mb-6">{t('trainingTitle')}</h2>
            <p className="mb-5 max-w-prose leading-relaxed text-ink-muted">
              {t('trainingDescription')}
            </p>
            <p className="mb-8 max-w-prose leading-relaxed text-ink-muted">
              {t('trainingDetails')}
            </p>
            <a
              href="https://digitalcampus.africa/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {t('trainingLink')}{' '}
              <ChevronRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-4">
            <IllustrativePhoto
              src="/images/formation-presentiel.jpg"
              alt={t('trainingAlt')}
              caption={t('illustrativePhoto')}
              frameClassName="aspect-[4/5]"
              sizes="(max-width: 1024px) 65vw, 35vw"
            />
            <IllustrativePhoto
              src="/images/formation-distance.jpg"
              alt={t('trainingRemoteAlt')}
              frameClassName="aspect-[3/4]"
              sizes="(max-width: 1024px) 45vw, 25vw"
            />
            <IllustrativePhoto
              src="/images/espace-travail.jpg"
              alt={t('workspaceAlt')}
              className="col-span-2"
              frameClassName="aspect-[16/7]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {referenceResult.records.length > 0 ? (
        <ClientCarousel references={referenceResult.records} />
      ) : (
        <section className="section border-y border-line bg-surface">
          <div className="shell">
            <p className="text-sm text-ink-muted">
              {referenceResult.error ? t('resourceError') : t('referencesEmpty')}
            </p>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-primary py-16 text-white lg:py-20">
        <div className="shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="h2 mb-4 text-white">{t('closingTitle')}</h2>
            <p className="max-w-prose leading-relaxed text-white/85">
              {t('closingDescription')}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-field bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface"
          >
            {cta('primary')}
          </Link>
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
  const t = await getTranslations({ locale: params.locale, namespace: 'home' });

  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/',
    locale: params.locale,
  });
}
