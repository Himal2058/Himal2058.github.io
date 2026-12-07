'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface HeroVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Autoplaying, muted background video for the homepage hero.
 * The src is attached after mount so the poster/text paint first and LCP is
 * unaffected. Reduced-motion users keep the still poster image. A small button
 * lets visitors opt into audio after they have interacted with the page.
 */
export function HeroVideo({ src, poster, className = '' }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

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

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    video.volume = 1;
    if (!next) void video.play().catch(() => undefined);
    setMuted(next);
  }

  return (
    <>
      <video
        ref={videoRef}
        aria-hidden="true"
        muted={muted}
        loop
        playsInline
        autoPlay
        preload="metadata"
        poster={poster}
        className={className}
      >
        {ready && <source src={src} type="video/mp4" />}
      </video>
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? 'Turn on video sound' : 'Turn off video sound'}
        className="absolute bottom-4 right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-black/75"
      >
        {muted ? <VolumeX className="size-4" aria-hidden="true" /> : <Volume2 className="size-4" aria-hidden="true" />}
        <span>{muted ? 'Sound off' : 'Sound on'}</span>
      </button>
    </>
  );
}
