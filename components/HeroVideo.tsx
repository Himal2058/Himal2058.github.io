'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface HeroVideoProps {
  src: string;
  /** Omit when a still image already sits behind the video. */
  poster?: string;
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
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Data-saver visitors and very slow connections keep the poster image.
    // Phones do get the video: it is a short ~3 MB clip that starts only after
    // the page has loaded, so the headline and photo paint first.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) return;

    let cancelled = false;
    const start = () => { if (!cancelled) setReady(true); };
    const afterLoad = () => window.setTimeout(start, 400);
    if (document.readyState === 'complete') {
      const timer = afterLoad();
      return () => { cancelled = true; window.clearTimeout(timer); };
    }
    let timer = 0;
    const onLoad = () => { timer = afterLoad(); };
    window.addEventListener('load', onLoad, { once: true });
    return () => { cancelled = true; window.removeEventListener('load', onLoad); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const video = videoRef.current;
    if (!video) return;
    // Setting src directly and calling load() is the most reliable way to get
    // iOS Safari and Android Chrome to start a muted inline video.
    video.muted = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.src = src;
    video.load();
    const tryPlay = () => { void video.play().catch(() => undefined); };
    video.addEventListener('canplay', tryPlay, { once: true });
    tryPlay();
    // Browsers pause background videos; resume when the tab is visible again.
    const onVisible = () => { if (!document.hidden) tryPlay(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', onVisible);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [ready, src]);

  useEffect(() => {
    return () => {
      void audioContextRef.current?.close().catch(() => undefined);
      audioContextRef.current = null;
      gainRef.current = null;
    };
  }, []);

  function enableAudioBoost(video: HTMLVideoElement) {
    if (audioContextRef.current) {
      void audioContextRef.current.resume().catch(() => undefined);
      return;
    }

    const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const context = new AudioCtx() as AudioContext;
      const source = context.createMediaElementSource(video);
      const gain = context.createGain();
      // Modest boost so speech/ambience is clear without clipping.
      gain.gain.value = 1.35;
      source.connect(gain);
      gain.connect(context.destination);
      audioContextRef.current = context;
      gainRef.current = gain;
      void context.resume().catch(() => undefined);
    } catch {
      // If Web Audio is unavailable, plain volume still works.
    }
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;

    if (!next) {
      enableAudioBoost(video);
      video.muted = false;
      video.volume = 1;
      void video.play().catch(() => undefined);
    } else {
      video.muted = true;
    }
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
        preload="none"
        poster={poster}
        className={className}
      >
        <track kind="captions" src="/no-speech.vtt" srcLang="en" label="English (no speech)" />
      </video>
      {ready && <button
        type="button"
        onClick={toggleSound}
        className="absolute bottom-4 right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-black/60 px-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-black/80"
      >
        {muted ? <VolumeX className="size-4" aria-hidden="true" /> : <Volume2 className="size-4" aria-hidden="true" />}
        <span>{muted ? 'Sound off' : 'Sound on'}</span>
      </button>}
    </>
  );
}
