import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { pageMetadata } from '@/lib/seo';
import { getPublicReferences } from '@/features/api/public';

export const dynamic = 'force-dynamic';

export default async function Projects() {
  const t = await getTranslations('projects');
  const { records: references, error } = await getPublicReferences();

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                {t('eyebrow')}
              </p>
              <h1 className="h1 mb-6">{t('title')}</h1>
              <p className="lead">
                {t('description')}
              </p>
            </div>
            <IllustrativePhoto
              src="/images/reunion-equipe.jpg"
              alt={t('heroAlt')}
              caption={t('heroCaption')}
              frameClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="shell">
          <p className="mb-5 max-w-prose text-sm leading-relaxed text-ink-muted">
            {t('photoNotice')}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <IllustrativePhoto
              src="/images/analyse-digitale.jpg"
              alt={t('dashboardAlt')}
              frameClassName="aspect-[16/10]"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            <IllustrativePhoto
              src="/images/communication-1.jpg"
              alt={t('interfaceAlt')}
              frameClassName="aspect-[16/10] md:aspect-auto md:h-full"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="shell">
          <h2 className="h2 mb-10">
            {t('referencesTitle')}
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {references.map((reference) => (
              <li
                key={reference.id}
                className="grid gap-3 py-6 md:grid-cols-[0.7fr_0.8fr_1.5fr] md:gap-8"
              >
                <h3 className="font-display text-xl">{reference.name}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-primary">
                  {reference.kind}
                </p>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {reference.detail}
                </p>
              </li>
            ))}
            {references.length === 0 && (
              <li className="py-8 text-sm text-ink-muted">
                {error ? t('loadError') : t('empty')}
              </li>
            )}
          </ul>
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
  const t = await getTranslations({ locale: params.locale, namespace: 'projects' });

  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/projects',
    locale: params.locale,
  });
}
