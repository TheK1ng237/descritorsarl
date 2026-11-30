import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';

export default async function Services() {
  const t = await getTranslations('services');
  const locale = await getLocale();
  const isFrench = locale === 'fr';

  const services = [
    {
      title: {
        fr: 'Développement web',
        en: 'Web development',
      },
      description: {
        fr: 'Analyse du besoin, conception de solutions web et développement d’applications adaptées aux usages de l’organisation.',
        en: 'Discovery, web solution design and application development shaped around how the organisation works.',
      },
      src: '/images/developpement-web.jpg',
      alt: {
        fr: 'Écran affichant du code sur un ordinateur portable.',
        en: 'A laptop screen displaying code.',
      },
      frameClassName: 'aspect-[5/4]',
    },
    {
      title: {
        fr: 'Communication digitale',
        en: 'Digital communication',
      },
      description: {
        fr: 'Accompagnement de la présence en ligne : stratégie de communication et gestion des réseaux sociaux.',
        en: 'Support for an organisation’s online presence through communication strategy and social media management.',
      },
      src: '/images/communication-2.jpg',
      alt: {
        fr: 'Applications de réseaux sociaux affichées sur un téléphone.',
        en: 'Social media apps displayed on a phone.',
      },
      frameClassName: 'aspect-[4/3]',
    },
    {
      title: {
        fr: 'Intelligence artificielle',
        en: 'Artificial intelligence',
      },
      description: {
        fr: 'Étude des processus de travail et intégration d’outils d’intelligence artificielle pour soutenir la productivité.',
        en: 'Reviewing work processes and integrating artificial intelligence tools to support productivity.',
      },
      src: '/images/analyse-digitale.jpg',
      alt: {
        fr: 'Tableau de bord consulté sur un ordinateur portable.',
        en: 'A dashboard viewed on a laptop.',
      },
      frameClassName: 'aspect-[5/4]',
    },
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
              {isFrench
                ? 'Les visuels de cette page sont des photos d’illustration sous licence Unsplash, et non des photographies de projets clients.'
                : 'Photos on this page are illustrative Unsplash images, not photographs of client projects.'}
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {services.map((service, index) => (
              <article
                key={service.title.fr}
                className={`grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                }`}
              >
                <IllustrativePhoto
                  src={service.src}
                  alt={isFrench ? service.alt.fr : service.alt.en}
                  frameClassName={service.frameClassName}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority={index === 0}
                />
                <div>
                  <h2 className="h2 mb-5">
                    {isFrench ? service.title.fr : service.title.en}
                  </h2>
                  <p className="mb-7 max-w-prose leading-relaxed text-ink-muted">
                    {isFrench
                      ? service.description.fr
                      : service.description.en}
                  </p>
                  {index === 0 && (
                    <ul className="mb-7 space-y-2 border-l-2 border-primary pl-4 text-sm text-ink-muted">
                      <li>
                        {isFrench
                          ? 'Analyse fonctionnelle et conception'
                          : 'Functional analysis and design'}
                      </li>
                      <li>
                        {isFrench
                          ? 'Développement d’interfaces web'
                          : 'Web interface development'}
                      </li>
                      <li>
                        {isFrench
                          ? 'Outils de gestion et d’administration'
                          : 'Management and administration tools'}
                      </li>
                    </ul>
                  )}
                  <Link href="/contact" className="link-underline">
                    {isFrench ? 'Discuter de ce besoin' : 'Discuss this need'}{' '}
                    <ChevronRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              Africa Digital Campus
            </p>
            <h2 className="h2 mb-5">
              {isFrench
                ? 'Des formations aux métiers du numérique.'
                : 'Training for digital careers.'}
            </h2>
            <p className="mb-7 max-w-prose leading-relaxed text-ink-muted">
              {isFrench
                ? 'La branche de formation de Descriptor propose des parcours en marketing digital, commerce en ligne, cloud et gestion de projets numériques, à distance ou en présentiel.'
                : 'Descriptor’s training programme covers digital marketing, e-commerce, cloud and digital project management, online or in person.'}
            </p>
            <a
              href="https://digitalcampus.africa/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {isFrench ? 'Consulter les formations' : 'View the courses'}{' '}
              <ChevronRight size={17} />
            </a>
          </div>
          <IllustrativePhoto
            src="/images/formation-presentiel.jpg"
            alt={
              isFrench
                ? 'Apprenants réunis pour une session de formation en présentiel.'
                : 'Learners gathered for an in-person training session.'
            }
            caption={
              isFrench
                ? 'Photo d’illustration · Unsplash'
                : 'Illustrative photo · Unsplash'
            }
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
  const isFrench = params.locale === 'fr';

  return {
    title: isFrench ? 'Nos services' : 'Services',
    description: isFrench
      ? 'Développement web, communication digitale, intelligence artificielle et formation numérique à Douala.'
      : 'Web development, digital communication, artificial intelligence and digital training in Douala.',
  };
}
