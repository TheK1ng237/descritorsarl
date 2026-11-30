import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { IllustrativePhoto } from '@/components/site/IllustrativePhoto';
import { references } from '@/lib/references';

export default async function Projects() {
  const t = await getTranslations('projects');
  const locale = await getLocale();
  const isFrench = locale === 'fr';

  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                Missions et références
              </p>
                  <h1 className="h1 mb-6">{t('title')}</h1>
              <p className="lead">
                    {isFrench
                      ? 'Des missions de communication digitale, des études de marché et des projets numériques menés avec des organisations au Cameroun et dans la sous-région.'
                      : 'Digital communication, market research and digital projects carried out with organisations in Cameroon and across the region.'}
              </p>
            </div>
            <IllustrativePhoto
              src="/images/reunion-equipe.jpg"
              alt={
                isFrench
                  ? 'Échange de travail entre deux professionnelles autour d’un ordinateur.'
                  : 'Two colleagues discussing work around a laptop.'
              }
              caption={
                isFrench
                  ? 'Photo d’illustration · Unsplash, sans lien avec les références ci-dessous'
                  : 'Illustrative Unsplash photo, unrelated to the references below'
              }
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
            {isFrench
              ? 'Les photos ci-dessous illustrent des activités numériques ; elles ne représentent pas les équipes, les clients ou les livrables des projets cités.'
              : 'Photos below illustrate digital work; they do not depict the teams, clients or deliverables of the projects listed.'}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <IllustrativePhoto
              src="/images/analyse-digitale.jpg"
              alt={
                isFrench
                  ? 'Ordinateur affichant un tableau de bord numérique.'
                  : 'A computer displaying a digital dashboard.'
              }
              frameClassName="aspect-[16/10]"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            <IllustrativePhoto
              src="/images/communication-1.jpg"
              alt={
                isFrench
                  ? 'Téléphone et ordinateur présentant une interface numérique.'
                  : 'A phone and computer showing a digital interface.'
              }
              frameClassName="aspect-[16/10] md:aspect-auto md:h-full"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="shell">
          <h2 className="h2 mb-10">
            {isFrench
              ? 'Références communiquées par Descriptor.'
              : 'References shared by Descriptor.'}
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {references.map((reference) => (
              <li
                key={reference.name}
                className="grid gap-3 py-6 md:grid-cols-[0.7fr_0.8fr_1.5fr] md:gap-8"
              >
                <h3 className="font-display text-xl">{reference.name}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-primary">
                  {isFrench ? reference.kind.fr : reference.kind.en}
                </p>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {isFrench ? reference.detail.fr : reference.detail.en}
                </p>
              </li>
            ))}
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
  const isFrench = params.locale === 'fr';

  return {
    title: isFrench ? 'Nos réalisations' : 'Projects',
    description: isFrench
      ? 'Références de Descriptor SARL : Hôtel Narita, PAD, Savants Sanette, Comptoir Fermier et Voratis · Numéroshop.'
      : 'Descriptor SARL references include Hôtel Narita, PAD, Savants Sanette, Comptoir Fermier and Voratis · Numéroshop.',
  };
}
