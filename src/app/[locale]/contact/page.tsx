import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ContactForm from '@/components/contact/ContactForm';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { pageMetadata } from '@/lib/seo';

export default async function Contact() {
  const t = await getTranslations('contact');

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            {t('eyebrow')}
          </div>
          <h1 className="h1 mb-6">{t('title')}</h1>
          <p className="lead mb-12 max-w-prose">
            {t('intro')}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
            <aside>
              <IllustrativePhoto
                src="/images/echange-professionnel.jpg"
                alt={t('photoAlt')}
                caption={t('illustrativePhoto')}
                className="mb-8"
                frameClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <h2 className="h3 mb-6">
                {t('detailsTitle')}
              </h2>
              <dl className="space-y-6 text-sm text-ink-muted">
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">
                    {t('addressLabel')}
                  </dt>
                  <dd>{t('city')}</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">
                    {t('phoneLabel')}
                  </dt>
                  <dd>
                    <a href="tel:+237674055596">+237 674 05 55 96</a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">{t('emailLabel')}</dt>
                  <dd className="break-all">contact@descriptor-sarl.com</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">
                    {t('referencesLabel')}
                  </dt>
                  <dd className="max-w-sm leading-relaxed">
                    Hôtel Narita · PAD · Savants Sanette · Comptoir Fermier · Voratis · Numéroshop
                  </dd>
                </div>
              </dl>
            </aside>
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
  const t = await getTranslations({ locale: params.locale, namespace: 'contact' });

  return pageMetadata({
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    pathname: '/contact',
    locale: params.locale,
  });
}
