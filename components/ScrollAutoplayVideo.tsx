'use client';

import { useEffect, useRef } from 'react';

interface ScrollAutoplayVideoProps {
  src: string;
  poster: string;
  title: string;
  caption: string;
  className?: string;
  /** Vertical 9:16 clips are framed narrower so they are not cropped. */
  portrait?: boolean;
}

export function ScrollAutoplayVideo({ src, poster, title, caption, className = '', portrait = false }: ScrollAutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Phones and data-saver visitors get the poster and a play button instead of
    // autoplay, so a few MB of video is never downloaded without a tap.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(max-width: 767px)').matches || connection?.saveData) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden && !reducedMotion.matches) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    }, { threshold: 0.55 });

    const handleVisibility = () => {
      if (document.hidden) video.pause();
    };

    observer.observe(video);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      video.pause();
    };
  }, []);

  return (
    <figure className={`card overflow-hidden ${portrait ? 'mx-auto max-w-sm' : ''} ${className}`}>
      <video
        ref={videoRef}
        className={`${portrait ? 'aspect-[9/16]' : 'aspect-video'} w-full bg-slate-950 object-cover`}
        controls
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={title}
      >
        <source src={src} type="video/mp4" />
        <track kind="captions" src="/no-speech.vtt" srcLang="en" label="English (no speech)" />
        Your browser does not support the workshop video.
      </video>
      <figcaption className="p-3 text-sm text-muted">{caption} <span className="text-xs">· Muted, plays when in view</span></figcaption>
    </figure>
  );
}
