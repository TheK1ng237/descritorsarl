import Image from 'next/image';

type IllustrativePhotoProps = {
  src: string;
  alt: string;
  className?: string;
  frameClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function IllustrativePhoto({
  src,
  alt,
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
    </figure>
  );
}
