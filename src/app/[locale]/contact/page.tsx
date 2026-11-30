import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import ContactForm from '@/components/contact/ContactForm';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';

export default async function Contact() {
  const t = await getTranslations('contact');
  const locale = await getLocale();
  const isFrench = locale === 'fr';

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            {isFrench ? 'Douala · Cameroun' : 'Douala · Cameroon'}
          </div>
          <h1 className="h1 mb-6">{t('title')}</h1>
          <p className="lead mb-12 max-w-prose">
            {isFrench
              ? 'Web, communication digitale ou intelligence artificielle : dites-nous en plus sur votre projet, nous vous répondons.'
              : 'Web, digital communication or artificial intelligence: tell us more about your project and we will get back to you.'}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm locale={locale} />
            <aside>
              <IllustrativePhoto
                src="/images/echange-professionnel.jpg"
                alt={
                  isFrench
                    ? 'Professionnels en discussion autour d’un projet.'
                    : 'Professionals discussing a project.'
                }
                caption={
                  isFrench
                    ? 'Photo d’illustration · Unsplash'
                    : 'Illustrative photo · Unsplash'
                }
                className="mb-8"
                frameClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <h2 className="h3 mb-6">
                {isFrench ? 'Informations pratiques' : 'Contact details'}
              </h2>
              <dl className="space-y-6 text-sm text-ink-muted">
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">
                    {isFrench ? 'Adresse' : 'Address'}
                  </dt>
                  <dd>{isFrench ? 'Douala, Cameroun' : 'Douala, Cameroon'}</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">
                    {isFrench ? 'Téléphone' : 'Phone'}
                  </dt>
                  <dd>
                    <a href="tel:+237674055596">+237 674 05 55 96</a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">Email</dt>
                  <dd className="break-all">contact@descriptor-sarl.com</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-mono text-label w-24">
                    {isFrench ? 'Références' : 'References'}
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
  const isFrench = params.locale === 'fr';

  return {
    title: isFrench ? 'Contact' : 'Contact',
    description: isFrench
      ? 'Contactez Descriptor SARL pour vos projets web, marketing digital et IA.'
      : 'Contact Descriptor SARL about your web, digital marketing and AI projects.',
  };
}
