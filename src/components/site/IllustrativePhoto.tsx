import Image from 'next/image';

type IllustrativePhotoProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  frameClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function IllustrativePhoto({
  src,
  alt,
  caption,
  className,
  frameClassName = 'aspect-[4/3]',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}: IllustrativePhotoProps) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden ${frameClassName}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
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
