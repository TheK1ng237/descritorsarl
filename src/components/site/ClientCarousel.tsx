'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Reference } from '@/features/api/types';
import { CrossfadePhoto } from './CrossfadePhoto';

const AUTOPLAY_DURATION_MS = 5000;

const referenceImages = [
  '/images/hotel-illustration.jpg',
  '/images/equipe-reunion.jpg',
  '/images/equipe-developpeurs.jpg',
  '/images/atelier-numerique.jpg',
  '/images/communication-1.jpg',
];

type ClientCarouselProps = {
  references: Reference[];
};

export function ClientCarousel({ references }: ClientCarouselProps) {
  const t = useTranslations('carousel');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const [progressEpoch, setProgressEpoch] = useState(0);
  const reference = references[activeIndex];
  const image = referenceImages[activeIndex % referenceImages.length];

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePlayback = () => {
      setIsReducedMotion(motionPreference.matches);
      setIsPlaying(!motionPreference.matches);
    };

    updatePlayback();
    motionPreference.addEventListener('change', updatePlayback);

    return () => motionPreference.removeEventListener('change', updatePlayback);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || isReducedMotion || references.length < 2) {
      return;
    }

    let frameId = 0;
    let startedAt = performance.now() - (progressRef.current / 100) * AUTOPLAY_DURATION_MS;
    const updateProgress = (now: number) => {
      const nextProgress = Math.min(100, ((now - startedAt) / AUTOPLAY_DURATION_MS) * 100);
      if (nextProgress >= 100) {
        progressRef.current = 0;
        setProgress(0);
        setActiveIndex((index) => (index + 1) % references.length);
        return;
      }
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      frameId = window.requestAnimationFrame(updateProgress);
    };
    frameId = window.requestAnimationFrame(updateProgress);

    return () => window.cancelAnimationFrame(frameId);
  }, [activeIndex, isHovered, isPlaying, isReducedMotion, progressEpoch, references.length]);

  if (!reference || !image) {
    return null;
  }

  const showPrevious = () => {
    progressRef.current = 0;
    setProgress(0);
    setProgressEpoch((epoch) => epoch + 1);
    setActiveIndex((index) => (index === 0 ? references.length - 1 : index - 1));
  };
  const showNext = () => {
    progressRef.current = 0;
    setProgress(0);
    setProgressEpoch((epoch) => epoch + 1);
    setActiveIndex((index) => (index + 1) % references.length);
  };

  return (
    <section
      className="section border-y border-line bg-surface"
      aria-label={t('sectionLabel')}
      aria-roledescription={t('carousel')}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsHovered(false);
        }
      }}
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
          <CrossfadePhoto
            src={image}
            alt={reference.name}
            caption={t('photoCaption')}
            frameClassName="aspect-[16/10]"
            sizes="(max-width: 768px) 100vw, 55vw"
          />

          <div aria-live="polite" aria-atomic="true">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.12em] text-primary">
              {reference.kind}
            </p>
            <h3 className="mb-5 font-display text-3xl text-ink md:text-4xl">
              {reference.name}
            </h3>
            <p className="max-w-prose leading-relaxed text-ink-muted">
              {reference.detail}
            </p>

            <div className="mt-8 flex items-center justify-between gap-5">
              <p className="font-mono text-xs text-ink-muted" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(references.length).padStart(2, '0')}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isReducedMotion}
                  onClick={() => {
                    progressRef.current = 0;
                    setProgress(0);
                    setProgressEpoch((epoch) => epoch + 1);
                    setIsPlaying((playing) => !playing);
                  }}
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
                  onClick={() => {
                    progressRef.current = 0;
                    setProgress(0);
                    setProgressEpoch((epoch) => epoch + 1);
                    setActiveIndex(index);
                  }}
                  aria-label={`${t('show')} ${item.name}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className="relative h-1.5 flex-1 overflow-hidden bg-line transition-colors hover:bg-primary/40"
                >
                  {index === activeIndex && (
                    <span
                      className="absolute inset-y-0 left-0 bg-primary"
                      style={{ width: `${progress}%` }}
                    />
                  )}
                </button>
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
