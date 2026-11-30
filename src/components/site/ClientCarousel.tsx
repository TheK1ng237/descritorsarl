'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Reference } from '@/lib/references';
import { IllustrativePhoto } from './IllustrativePhoto';

const referenceImages = [
  {
    src: '/images/hotel-illustration.jpg',
    alt: { fr: 'Hôtel en bord de mer.', en: 'A seaside hotel.' },
  },
  {
    src: '/images/equipe-reunion.jpg',
    alt: {
      fr: 'Équipe en réunion devant un tableau de planification.',
      en: 'Team meeting around a planning board.',
    },
  },
  {
    src: '/images/equipe-developpeurs.jpg',
    alt: {
      fr: 'Collègues travaillant ensemble sur ordinateur.',
      en: 'Colleagues working together at a computer.',
    },
  },
  {
    src: '/images/atelier-numerique.jpg',
    alt: {
      fr: 'Espace de travail avec une table de réunion.',
      en: 'A workspace with a meeting table.',
    },
  },
  {
    src: '/images/communication-1.jpg',
    alt: {
      fr: 'Téléphone présentant une interface numérique.',
      en: 'A smartphone displaying a digital interface.',
    },
  },
] as const;

type ClientCarouselProps = {
  references: Reference[];
};

export function ClientCarousel({ references }: ClientCarouselProps) {
  const locale = useLocale();
  const isFrench = locale === 'fr';
  const [activeIndex, setActiveIndex] = useState(0);
  const reference = references[activeIndex];
  const image = referenceImages[activeIndex];

  if (!reference || !image) {
    return null;
  }

  const showPrevious = () => {
    setActiveIndex((index) => (index === 0 ? references.length - 1 : index - 1));
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % references.length);
  };

  return (
    <section
      className="section border-y border-line bg-surface"
      aria-label={isFrench ? 'Références clients' : 'Client references'}
      aria-roledescription={isFrench ? 'carrousel' : 'carousel'}
    >
      <div className="shell">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {isFrench ? 'Nos références' : 'Selected references'}
            </p>
            <h2 className="h2">
              {isFrench ? 'Ils nous ont fait confiance.' : 'Organizations we have worked with.'}
            </h2>
          </div>
          <Link href="/projects" className="link-underline">
            {isFrench ? 'Toutes les références' : 'All references'}
            <ChevronRight size={17} />
          </Link>
        </div>

        <div
          className="grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14"
          role="group"
          aria-roledescription={isFrench ? 'diapositive' : 'slide'}
          aria-label={`${activeIndex + 1} ${isFrench ? 'sur' : 'of'} ${references.length}`}
        >
          <IllustrativePhoto
            key={image.src}
            src={image.src}
            alt={isFrench ? image.alt.fr : image.alt.en}
            caption={
              isFrench
                ? 'Photo d’illustration · ne représente pas ce client'
                : 'Illustrative photo · does not depict this client'
            }
            frameClassName="aspect-[16/10]"
            sizes="(max-width: 768px) 100vw, 55vw"
          />

          <div aria-live="polite" aria-atomic="true">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.12em] text-primary">
              {isFrench ? reference.kind.fr : reference.kind.en}
            </p>
            <h3 className="mb-5 font-display text-3xl text-ink md:text-4xl">
              {reference.name}
            </h3>
            <p className="max-w-prose leading-relaxed text-ink-muted">
              {isFrench ? reference.detail.fr : reference.detail.en}
            </p>

            <div className="mt-8 flex items-center justify-between gap-5">
              <p className="font-mono text-xs text-ink-muted" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(references.length).padStart(2, '0')}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  className="rounded-field border border-line p-2.5 text-ink transition-colors hover:border-primary hover:text-primary"
                  aria-label={isFrench ? 'Référence précédente' : 'Previous reference'}
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="rounded-field border border-line p-2.5 text-ink transition-colors hover:border-primary hover:text-primary"
                  aria-label={isFrench ? 'Référence suivante' : 'Next reference'}
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            <div className="mt-5 flex gap-2" role="group" aria-label={isFrench ? 'Choisir une référence' : 'Choose a reference'}>
              {references.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${isFrench ? 'Afficher' : 'Show'} ${item.name}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-1.5 flex-1 transition-colors ${
                    index === activeIndex ? 'bg-primary' : 'bg-line hover:bg-primary/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="mt-8 max-w-prose text-xs leading-relaxed text-ink-muted">
          {isFrench
            ? 'Les missions et références sont décrites à partir des informations communiquées par Descriptor SARL. Les photos sont des illustrations libres de droits.'
            : 'Projects and references are described from information provided by Descriptor SARL. Photos are illustrative stock images.'}
        </p>
      </div>
    </section>
  );
}
