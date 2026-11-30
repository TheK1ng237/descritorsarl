'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type CrossfadePhotoProps = {
  src: string;
  alt: string;
  caption?: string;
  frameClassName?: string;
  sizes?: string;
};

const FADE_DURATION_MS = 700;

export function CrossfadePhoto({
  src,
  alt,
  caption,
  frameClassName = 'aspect-[4/3]',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: CrossfadePhotoProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [previousSrc, setPreviousSrc] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const currentSrcRef = useRef(src);

  useEffect(() => {
    if (src === currentSrcRef.current) return;

    const previous = currentSrcRef.current;
    currentSrcRef.current = src;
    setPreviousSrc(previous);
    setCurrentSrc(src);
    setIsTransitioning(true);
    setHasStarted(false);

    const frameId = window.requestAnimationFrame(() => setHasStarted(true));
    const timeoutId = window.setTimeout(() => {
      setPreviousSrc(null);
      setIsTransitioning(false);
      setHasStarted(false);
    }, FADE_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, [src]);

  return (
    <figure>
      <div className={`relative overflow-hidden ${frameClassName}`}>
        {previousSrc && (
          <Image
            src={previousSrc}
            alt=""
            fill
            sizes={sizes}
            aria-hidden="true"
            className={`absolute inset-0 object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
              isTransitioning && hasStarted ? 'opacity-0' : 'opacity-100'
            }`}
          />
        )}
        <Image
          src={currentSrc}
          alt={alt}
          fill
          sizes={sizes}
          priority
          className={`absolute inset-0 object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
            isTransitioning && !hasStarted ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>
      {caption && (
        <figcaption className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
