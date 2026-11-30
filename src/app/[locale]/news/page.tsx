import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function News() {
  const t = await getTranslations('news');
  const locale = await getLocale();
  const isFrench = locale === 'fr';

  return (
    <main>
      <section className="section">
        <div className="shell">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Descriptor SARL
          </p>
          <h1 className="h1 mb-6">{t('title')}</h1>
          <p className="lead max-w-prose">
            {isFrench
              ? 'Aucune actualité n’a été publiée à ce jour.'
              : 'No news has been published yet.'}
          </p>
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
  return {
    title: params.locale === 'fr' ? 'Actualités' : 'News',
    description:
      params.locale === 'fr'
        ? 'Dernières nouvelles et publications de Descriptor SARL.'
        : 'Latest updates from Descriptor SARL.',
  };
}
