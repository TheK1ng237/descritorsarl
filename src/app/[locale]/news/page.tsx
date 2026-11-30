import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

export default async function News() {
  const t = await getTranslations('news');

  return (
    <main>
      <section className="section">
        <div className="shell">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Descriptor SARL
          </p>
          <h1 className="h1 mb-6">{t('title')}</h1>
          <p className="lead max-w-prose">{t('empty')}</p>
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
  const t = await getTranslations({ locale: params.locale, namespace: 'news' });

  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/news',
    locale: params.locale,
  });
}
