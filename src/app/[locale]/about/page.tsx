import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { ChevronRight } from 'lucide-react';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';

export default async function About() {
  const t = await getTranslations('about');
  const locale = await getLocale();
  const isFrench = locale === 'fr';

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                {isFrench
                  ? 'Descriptor SARL · Douala, Cameroun'
                  : 'Descriptor SARL · Douala, Cameroon'}
              </p>
              <h1 className="h1 mb-6">{t('title')}</h1>
              <p className="lead mb-6">{t('content')}</p>
              <p className="max-w-prose leading-relaxed text-ink-muted">
                {isFrench
                  ? 'Fondée en 2016 par Armand Nguiffo, l’agence conseille ses clients et peut aussi réaliser les projets qu’elle accompagne, de la conception à la mise en œuvre.'
                  : 'Founded in 2016 by Armand Nguiffo, the consultancy advises clients and can also deliver the projects it supports, from planning through implementation.'}
              </p>
            </div>
            <IllustrativePhoto
              src="/images/reunion-equipe.jpg"
              alt={
                isFrench
                  ? 'Deux collègues travaillent ensemble devant un ordinateur.'
                  : 'Two colleagues working together at a computer.'
              }
              caption={
                isFrench
                  ? 'Photo d’illustration · Unsplash'
                  : 'Illustrative photo · Unsplash'
              }
              frameClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>

          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-line pt-10 lg:grid-cols-3 lg:gap-12">
            <div>
              <h2 className="h3 mb-4">
                {isFrench ? 'Conseil et réalisation' : 'Advice and delivery'}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {isFrench
                  ? 'L’équipe accompagne les organisations dans leurs enjeux numériques, puis peut prendre en charge les éléments et activités recommandés.'
                  : 'The team advises organisations on digital challenges and can then deliver the recommended work.'}
              </p>
            </div>

            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-10">
              <h2 className="h3 mb-4">
                {isFrench ? 'Trois pôles d’activité' : 'Three areas of work'}
              </h2>
              <ul className="space-y-4 text-sm text-ink-muted">
                <li className="flex gap-3">
                  <span className="font-mono font-bold text-primary">Web</span>
                  {isFrench
                    ? 'Développement de sites, applications et solutions numériques.'
                    : 'Websites, applications and digital solutions.'}
                </li>
                <li className="flex gap-3">
                  <span className="font-mono font-bold text-primary">
                    Communication digitale
                  </span>
                  {isFrench
                    ? 'Stratégie et accompagnement des réseaux sociaux.'
                    : 'Social media strategy and support.'}
                </li>
                <li className="flex gap-3">
                  <span className="font-mono font-bold text-primary">
                    Intelligence artificielle
                  </span>
                  {isFrench
                    ? 'Intégration d’outils d’IA aux processus de travail.'
                    : 'Integrating AI tools into work processes.'}
                </li>
              </ul>
            </div>

            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-10">
              <IllustrativePhoto
                src="/images/formation.jpg"
                alt={
                  isFrench
                    ? 'Petit groupe échange autour d’un ordinateur pendant une formation.'
                    : 'A small group exchanging ideas around a laptop during training.'
                }
                frameClassName="mb-5 aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
              <h2 className="h3 mb-4">Africa Digital Campus</h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {isFrench
                  ? 'Projet de formation de Descriptor : marketing digital, commerce en ligne, cloud et gestion de projets numériques. L’offre s’est développée pour inclure des cours à distance et des sessions en présentiel.'
                  : 'Descriptor’s training programme covers digital marketing, e-commerce, cloud and digital project management, with remote and in-person classes.'}
              </p>
              <a
                href="https://digitalcampus.africa/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-4 inline-flex"
              >
                {isFrench ? 'Découvrir le campus' : 'Explore the campus'}{' '}
                <ChevronRight size={16} />
              </a>
            </div>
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
    title: isFrench ? 'À propos' : 'About',
    description: isFrench
      ? 'Créée à Douala en 2016, Descriptor SARL réunit le développement web, la communication digitale, l’intelligence artificielle et la formation.'
      : 'Founded in Douala in 2016, Descriptor SARL works across web development, digital communication, artificial intelligence and training.',
  };
}
