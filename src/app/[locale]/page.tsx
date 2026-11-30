import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ClientCarousel } from '@/components/site/ClientCarousel';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { references } from '@/lib/references';

const departments = [
  {
    title: { fr: 'Développement web', en: 'Web development' },
    description: {
      fr: 'Sites, applications et outils numériques conçus pour les besoins de chaque organisation.',
      en: 'Websites, applications and digital tools built around each organisation’s needs.',
    },
    src: '/images/developpement-web.jpg',
    alt: {
      fr: 'Ordinateur affichant du code pendant un travail de développement.',
      en: 'A computer displaying code during development work.',
    },
  },
  {
    title: { fr: 'Communication digitale', en: 'Digital communication' },
    description: {
      fr: 'Stratégie, présence sur les réseaux sociaux et accompagnement de la communication en ligne.',
      en: 'Digital strategy, social media presence and support for online communication.',
    },
    src: '/images/communication-1.jpg',
    alt: {
      fr: 'Téléphone et ordinateur utilisés pour consulter une interface numérique.',
      en: 'A phone and computer used to view a digital interface.',
    },
  },
  {
    title: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
    description: {
      fr: 'Intégration d’outils d’IA dans les processus de travail et de productivité.',
      en: 'Integrating AI tools into work and productivity processes.',
    },
    src: '/images/analyse-digitale.jpg',
    alt: {
      fr: 'Tableau de bord consulté sur un ordinateur portable.',
      en: 'A dashboard viewed on a laptop.',
    },
  },
] as const;

export default async function Home() {
  const cta = await getTranslations('cta');
  const nav = await getTranslations('nav');
  const locale = await getLocale();
  const isFrench = locale === 'fr';

  return (
    <main>
      <section className="border-b border-line">
        <div className="shell grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {isFrench
                ? 'Descriptor SARL · Douala, Cameroun'
                : 'Descriptor SARL · Douala, Cameroon'}
            </p>
            <h1 className="h1 mb-6">
              {isFrench
                ? 'Saisir l’opportunité du digital.'
                : 'Make room for digital opportunity.'}
            </h1>
            <p className="lead mb-8">
              {isFrench
                ? 'Depuis 2016, Descriptor conseille et accompagne les organisations dans le web, le marketing digital et l’intégration de l’intelligence artificielle à leurs activités.'
                : 'Since 2016, Descriptor has advised and supported organisations with web development, digital marketing and the integration of artificial intelligence into their work.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-primary">
                {nav('services')}
              </Link>
              <Link href="/contact" className="btn btn-outline">
                {cta('primary')}
              </Link>
            </div>
            <p className="mt-8 border-l-2 border-primary pl-4 text-sm text-ink-muted">
              {isFrench
                ? 'Du conseil à la réalisation, un interlocuteur à chaque étape.'
                : 'From advice to delivery, one team to guide the work at each step.'}
            </p>
          </div>

          <IllustrativePhoto
            src="/images/equipe-developpeurs.jpg"
            alt={
              isFrench
                ? 'Échange de travail entre collègues autour d’un ordinateur.'
                : 'Colleagues discussing work around a computer.'
            }
            caption={
              isFrench
                ? 'Photo d’illustration · Unsplash'
                : 'Illustrative photo · Unsplash'
            }
            frameClassName="aspect-[4/3] lg:aspect-[5/6]"
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <h2 className="h2 max-w-3xl">
              {isFrench
                ? 'Trois pôles, du conseil jusqu’à la mise en œuvre.'
                : 'Three areas of work, from advice through to delivery.'}
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              {isFrench
                ? 'Descriptor réunit le développement web, la communication digitale et l’intelligence artificielle au sein de la même agence.'
                : 'Descriptor brings web development, digital communication and artificial intelligence together in one consultancy.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-3">
            {departments.map((department) => (
              <article key={department.title.fr}>
                <IllustrativePhoto
                  src={department.src}
                  alt={isFrench ? department.alt.fr : department.alt.en}
                  frameClassName="aspect-[5/4]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <h3 className="h3 mb-3 mt-5">
                  {isFrench ? department.title.fr : department.title.en}
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                  {isFrench
                    ? department.description.fr
                    : department.description.en}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-surface">
        <div className="shell grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              Africa Digital Campus
            </p>
            <h2 className="h2 mb-6">
              La formation numérique, en ligne et en présentiel.
            </h2>
            <p className="mb-5 max-w-prose leading-relaxed text-ink-muted">
              {isFrench
                ? 'Africa Digital Campus est le projet de formation porté par Descriptor. Les programmes couvrent notamment le marketing digital, le commerce en ligne, le cloud et la gestion de projets numériques.'
                : 'Africa Digital Campus is Descriptor’s training programme. Courses include digital marketing, e-commerce, cloud and digital project management.'}
            </p>
            <p className="mb-8 max-w-prose leading-relaxed text-ink-muted">
              {isFrench
                ? 'Les sessions à distance permettent de suivre les cours depuis différents pays ; des rencontres en présentiel complètent le parcours lorsque le format le demande.'
                : 'Remote sessions welcome learners in different countries, with in-person classes available when the programme calls for them.'}
            </p>
            <a
              href="https://digitalcampus.africa/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {isFrench
                ? 'Découvrir Africa Digital Campus'
                : 'Explore Africa Digital Campus'}{' '}
              <ChevronRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-4">
            <IllustrativePhoto
              src="/images/formation-presentiel.jpg"
              alt={
                isFrench
                  ? 'Cours en présentiel avec un formateur et des apprenants.'
                  : 'In-person class with an instructor and learners.'
              }
              caption={isFrench ? 'Photo d’illustration' : 'Illustrative photo'}
              frameClassName="aspect-[4/5]"
              sizes="(max-width: 1024px) 65vw, 35vw"
            />
            <IllustrativePhoto
              src="/images/formation-distance.jpg"
              alt={
                isFrench
                  ? 'Échange à distance autour d’un ordinateur portable.'
                  : 'Remote discussion around a laptop.'
              }
              frameClassName="aspect-[3/4]"
              sizes="(max-width: 1024px) 45vw, 25vw"
            />
            <IllustrativePhoto
              src="/images/espace-travail.jpg"
              alt={
                isFrench
                  ? 'Espace de travail lumineux avec une table de réunion.'
                  : 'A bright workspace with a meeting table.'
              }
              className="col-span-2"
              frameClassName="aspect-[16/7]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <ClientCarousel references={references} />

      <section className="border-t border-line bg-primary py-16 text-white lg:py-20">
        <div className="shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="h2 mb-4 text-white">
              {isFrench ? 'Parlons de votre projet.' : 'Tell us about your project.'}
            </h2>
            <p className="max-w-prose leading-relaxed text-white/85">
              {isFrench
                ? 'Un besoin en développement web, en communication digitale ou en automatisation ? Présentez-nous votre contexte.'
                : 'Need help with web development, digital communication or automation? Tell us about your goals.'}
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
  const isFrench = params.locale === 'fr';

  return {
    title: isFrench ? 'Accueil' : 'Home',
    description: isFrench
      ? 'Depuis Douala, Descriptor SARL conseille et réalise des projets en développement web, communication digitale et intelligence artificielle.'
      : 'Based in Douala, Descriptor SARL advises on and delivers web development, digital communication and artificial intelligence projects.',
  };
}
