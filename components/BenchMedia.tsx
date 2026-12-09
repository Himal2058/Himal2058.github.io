import Image from 'next/image';
import { ScrollAutoplayVideo } from '@/components/ScrollAutoplayVideo';

export interface MediaPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface MediaVideo {
  src: string;
  poster: string;
  title: string;
  caption: string;
  portrait?: boolean;
}

interface Props {
  heading?: string;
  intro?: string;
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  className?: string;
}

/**
 * Photos and short clips for a service or product page. Photos are lazy
 * WebP via next/image; videos keep preload="none" and only autoplay on
 * larger screens when scrolled into view.
 */
export function BenchMedia({ heading = 'From the workshop', intro, photos = [], videos = [], className = 'pt-8' }: Props) {
  if (photos.length === 0 && videos.length === 0) return null;

  return (
    <section className={className} aria-label={heading}>
      <p className="eyebrow">Photos and video</p>
      <h2 className="heading-3 mb-1 mt-2">{heading}</h2>
      {intro && <p className="mb-3 text-sm leading-6 text-muted">{intro}</p>}

      {photos.length > 0 && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map(photo => (
            <figure key={photo.src} className="mosaic-tile reveal aspect-[4/3] bg-canvas">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {videos.length > 0 && (
        <div className={`mt-4 grid gap-4 ${videos.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {videos.map(video => (
            <ScrollAutoplayVideo key={video.src} {...video} />
          ))}
        </div>
      )}
    </section>
  );
}
