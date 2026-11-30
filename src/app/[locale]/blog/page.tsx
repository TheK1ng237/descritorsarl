import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getPublicNews } from '@/features/api/public';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

function formatDate(value: string, locale: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(date);
}

export default async function Blog({ params }: { params: { locale: string } }) {
  const t = await getTranslations('blog');
  const { records, error } = await getPublicNews(params.locale);

  return (
    <main>
      <section className="section">
        <div className="shell">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Descriptor SARL
          </p>
          <h1 className="h1 mb-4">{t('title')}</h1>
          <p className="lead max-w-prose">{t('subtitle')}</p>
          {records.length === 0 ? (
            <p className="mt-12 max-w-prose text-ink-muted">{error ? t('loadError') : t('empty')}</p>
          ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {records.map((item) => {
                const date = item.publishedAt ? formatDate(item.publishedAt, params.locale) : null;
                return (
                  <article key={item.id} className="card overflow-hidden">
                    {item.coverImage && (
                      <div className="relative aspect-video bg-surface">
                        <Image
                          src={item.coverImage}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      {date && (
                        <time
                          className="mb-3 block font-mono text-xs text-ink-muted"
                          dateTime={item.publishedAt ?? undefined}
                        >
                          {date}
                        </time>
                      )}
                      <h2 className="h2 mb-3">{item.title}</h2>
                      {item.excerpt && (
                        <p className="mb-5 text-sm leading-relaxed text-ink-muted">{item.excerpt}</p>
                      )}
                      <Link
                        href={`/blog/${encodeURIComponent(item.slug)}`}
                        className="font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        {t('readArticle')} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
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
  const t = await getTranslations({ locale: params.locale, namespace: 'blog' });
  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/blog',
    locale: params.locale,
  });
}
