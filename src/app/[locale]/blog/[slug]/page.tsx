import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getPublicNews } from '@/features/api/public';
import { ArticleActions } from '@/features/blog/ArticleActions';
import { BlogContent } from '@/features/blog/BlogContent';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function BlogArticle({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const t = await getTranslations('blog');
  const { records, error } = await getPublicNews(params.locale);
  if (error) {
    return (
      <main>
        <section className="section">
          <div className="shell">
            <p role="alert" className="lead max-w-prose">{t('loadError')}</p>
            <Link href="/blog" className="mt-6 inline-block text-primary underline">
              {t('backToBlog')}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const article = records.find((item) => item.slug === params.slug);
  if (!article) notFound();

  const publishedDate = article.publishedAt ? new Date(article.publishedAt) : null;
  const validPublishedDate = publishedDate && !Number.isNaN(publishedDate.getTime())
    ? publishedDate
    : null;
  const readingMinutes = Math.max(1, Math.ceil(article.content.trim().split(/\s+/).length / 220));

  return (
    <main className="pb-20">
      <article>
        <header className="border-b border-line bg-surface/70">
          <div className="shell max-w-5xl py-10 md:py-16">
            <Link href="/blog" className="link-underline mb-10">
              <span aria-hidden="true">←</span> {t('backToBlog')}
            </Link>
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
              <span className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 font-mono uppercase tracking-[0.12em] text-primary">
                Blog
              </span>
              {validPublishedDate && (
                <time dateTime={article.publishedAt ?? undefined}>
                  {new Intl.DateTimeFormat(params.locale, { dateStyle: 'long' }).format(validPublishedDate)}
                </time>
              )}
              <span aria-hidden="true">·</span>
              <span>{params.locale === 'fr' ? `${readingMinutes} min de lecture` : `${readingMinutes} min read`}</span>
            </div>
            <h1 className="h1 max-w-4xl text-balance">{article.title}</h1>
            {article.excerpt && (
              <p className="lead mt-7 max-w-3xl text-lg md:text-xl">{article.excerpt}</p>
            )}
            <div className="mt-8">
              <ArticleActions isFrench={params.locale === 'fr'} />
            </div>
          </div>
        </header>

        <div className="shell max-w-5xl">
          {article.coverImage && (
            <figure className="relative -mt-2 mb-12 aspect-[16/9] overflow-hidden rounded-panel border border-line bg-surface md:mb-16">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                unoptimized
                priority
                className="object-cover"
              />
            </figure>
          )}
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-16">
            <div className="min-w-0">
              <BlogContent content={article.content} />
              <div className="mt-14 border-t border-line pt-8">
                <Link href="/blog" className="btn btn-outline">
                  <span aria-hidden="true">←</span> {t('backToBlog')}
                </Link>
              </div>
            </div>
            <aside className="hidden lg:block">
              <div className="sticky top-28 border-l-2 border-primary/30 pl-5">
                <p className="eyebrow">{params.locale === 'fr' ? 'Lecture' : 'Reading'}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {params.locale === 'fr'
                    ? `Environ ${readingMinutes} minute${readingMinutes > 1 ? 's' : ''} de lecture.`
                    : `About ${readingMinutes} minute${readingMinutes > 1 ? 's' : ''} to read.`}
                </p>
                <Link href="/blog" className="link-underline mt-5">
                  {t('backToBlog')}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const { records } = await getPublicNews(params.locale);
  const article = records.find((item) => item.slug === params.slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.excerpt || article.content.slice(0, 160),
    pathname: `/blog/${encodeURIComponent(article.slug)}`,
    locale: params.locale,
    image: article.coverImage || undefined,
  });
}
