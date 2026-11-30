'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Reference } from '@/lib/references';
import { IllustrativePhoto } from './IllustrativePhoto';

const referenceImages = [
  { src: '/images/hotel-illustration.jpg', key: 'hotel' },
  { src: '/images/equipe-reunion.jpg', key: 'meeting' },
  { src: '/images/equipe-developpeurs.jpg', key: 'developers' },
  { src: '/images/atelier-numerique.jpg', key: 'workspace' },
  { src: '/images/communication-1.jpg', key: 'interface' },
] as const;

type ClientCarouselProps = {
  references: Reference[];
};

export function ClientCarousel({ references }: ClientCarouselProps) {
  const t = useTranslations('carousel');
  const projectT = useTranslations('projects');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const reference = references[activeIndex];
  const image = referenceImages[activeIndex];

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePlayback = () => setIsPlaying(!motionPreference.matches);

    updatePlayback();
    motionPreference.addEventListener('change', updatePlayback);

    return () => motionPreference.removeEventListener('change', updatePlayback);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || references.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % references.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isHovered, isPlaying, references.length]);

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
      aria-label={t('sectionLabel')}
      aria-roledescription={t('carousel')}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="shell">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              {t('eyebrow')}
            </p>
            <h2 className="h2">{t('title')}</h2>
          </div>
          <Link href="/projects" className="link-underline">
            {t('allReferences')}
            <ChevronRight size={17} />
          </Link>
        </div>

        <div
          className="grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14"
          role="group"
          aria-roledescription={t('slide')}
          aria-label={`${activeIndex + 1} ${t('of')} ${references.length}`}
        >
          <IllustrativePhoto
            key={image.src}
            src={image.src}
            alt={t(`images.${image.key}`)}
            caption={t('photoCaption')}
            frameClassName="aspect-[16/10]"
            sizes="(max-width: 768px) 100vw, 55vw"
          />

          <div aria-live="polite" aria-atomic="true">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.12em] text-primary">
              {projectT(`references.${reference.id}.kind`)}
            </p>
            <h3 className="mb-5 font-display text-3xl text-ink md:text-4xl">
              {reference.name}
            </h3>
            <p className="max-w-prose leading-relaxed text-ink-muted">
              {projectT(`references.${reference.id}.detail`)}
            </p>

            <div className="mt-8 flex items-center justify-between gap-5">
              <p className="font-mono text-xs text-ink-muted" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(references.length).padStart(2, '0')}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((playing) => !playing)}
                  className="rounded-field border border-line p-2.5 text-ink transition-colors hover:border-primary hover:text-primary"
                  aria-label={isPlaying ? t('pauseAutoplay') : t('resumeAutoplay')}
                >
                  {isPlaying ? <Pause size={19} /> : <Play size={19} />}
                </button>
                <button
                  type="button"
                  onClick={showPrevious}
                  className="rounded-field border border-line p-2.5 text-ink transition-colors hover:border-primary hover:text-primary"
                  aria-label={t('previous')}
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="rounded-field border border-line p-2.5 text-ink transition-colors hover:border-primary hover:text-primary"
                  aria-label={t('next')}
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            <div className="mt-5 flex gap-2" role="group" aria-label={t('choose')}>
              {references.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${t('show')} ${item.name}`}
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
          {t('photoNote')}
        </p>
      </div>
    </section>
  );
}
