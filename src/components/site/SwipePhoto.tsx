'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './SwipePhoto.module.css';

export type SlideDirection = 'next' | 'previous';

type SwipePhotoProps = {
  src: string;
  alt: string;
  direction: SlideDirection;
  frameClassName?: string;
  sizes?: string;
};

const SLIDE_DURATION_MS = 500;

export function SwipePhoto({
  src,
  alt,
  direction,
  frameClassName = 'aspect-[4/3]',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: SwipePhotoProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [previousSrc, setPreviousSrc] = useState<string | null>(null);
  const [currentDirection, setCurrentDirection] = useState(direction);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [incomingImageLoaded, setIncomingImageLoaded] = useState(true);
  const currentSrcRef = useRef(src);

  useEffect(() => {
    if (src === currentSrcRef.current) return;

    setPreviousSrc(currentSrcRef.current);
    currentSrcRef.current = src;
    setCurrentSrc(src);
    setCurrentDirection(direction);
    setIsTransitioning(true);
    setHasStarted(false);
    setIncomingImageLoaded(false);
  }, [direction, src]);

  useEffect(() => {
    if (!isTransitioning || !incomingImageLoaded) return;

    setHasStarted(true);
    const timeoutId = window.setTimeout(() => {
      setPreviousSrc(null);
      setIsTransitioning(false);
      setHasStarted(false);
    }, SLIDE_DURATION_MS + 50);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [incomingImageLoaded, isTransitioning]);

  const incomingClassName = !isTransitioning
    ? ''
    : hasStarted
      ? currentDirection === 'next' ? styles.enterFromRight : styles.enterFromLeft
      : currentDirection === 'next' ? styles.preEnterFromRight : styles.preEnterFromLeft;
  const outgoingClassName = isTransitioning && hasStarted
    ? currentDirection === 'next' ? styles.exitToLeft : styles.exitToRight
    : '';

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
            className={`absolute inset-0 object-cover ${outgoingClassName}`}
          />
        )}
        <Image
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          fill
          sizes={sizes}
          priority
          onLoad={() => setIncomingImageLoaded(true)}
          className={`absolute inset-0 object-cover ${incomingClassName}`}
        />
      </div>
    </figure>
  );
}
