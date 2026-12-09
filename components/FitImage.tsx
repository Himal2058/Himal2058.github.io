import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Tailwind aspect class for the frame. */
  aspect?: string;
}

/**
 * Shows a photo whole (never stretched, cropped hard or blown up past its
 * height) on a soft blurred copy of itself. Used for hero photos whose source
 * files are smaller or a different shape than the frame.
 */
export function FitImage({ src, alt, priority = false, sizes = '(min-width: 1024px) 70vw, 100vw', className = '', aspect = 'aspect-[16/9]' }: Props) {
  return (
    <div className={`relative ${aspect} overflow-hidden bg-ink ${className}`}>
      <Image src={src} alt="" aria-hidden="true" fill sizes="25vw" quality={40} className="fit-backdrop scale-125 object-cover opacity-70 blur-2xl" />
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-contain" />
    </div>
  );
}
