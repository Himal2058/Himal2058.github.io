'use client';

import { useEffect, useRef, useState } from 'react';

interface HeroVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Autoplaying, muted background video for the homepage hero.
 * The src is attached after mount so the poster/text paint first and LCP is
 * unaffected. Reduced-motion users keep the still poster image.
 */
export function HeroVideo({ src, poster, className = '' }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const start = () => setReady(true);
    const idle = (window as any).requestIdleCallback;
    if (typeof idle === 'function') {
      const id = idle(start, { timeout: 1000 });
      return () => (window as any).cancelIdleCallback(id);
    }
    const timer = window.setTimeout(start, 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      void video.play().catch(() => undefined);
    }
  }, [ready]);

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      poster={poster}
      className={className}
    >
      {ready && <source src={src} type="video/mp4" />}
    </video>
  );
}
