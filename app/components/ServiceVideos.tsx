"use client";

import { useEffect, useRef } from "react";
import { asset } from "../lib/asset";

// Vidéos de chantier en lien avec la prestation de la page. Lecture muette,
// en boucle et ralentie, uniquement quand la vidéo est à l'écran.
type Clip = {
  src: string;
  poster: string;
  label: string;
  city: string;
  alt: string;
  speed: number;
};

export function ServiceVideos({ clips }: { clips: Clip[] }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && e.intersectionRatio >= 0.5) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: [0, 0.5, 1] },
    );
    for (const v of refs.current) if (v) observer.observe(v);
    return () => observer.disconnect();
  }, []);

  if (clips.length === 0) return null;

  return (
    <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
      {clips.map((v, i) => (
        <figure
          key={v.src}
          className="relative aspect-[9/16] w-[62%] shrink-0 snap-center overflow-hidden rounded-2xl border-[3px] border-cta bg-ink shadow-xl shadow-accent/20 sm:w-[30%] lg:w-[23%]"
        >
          <video
            ref={(el) => {
              refs.current[i] = el;
              if (el) el.defaultPlaybackRate = v.speed;
            }}
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = v.speed;
            }}
            className="h-full w-full object-cover"
            poster={asset(v.poster)}
            muted
            loop
            playsInline
            preload="none"
            aria-label={v.alt}
          >
            <source src={asset(v.src)} type="video/mp4" />
          </video>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent px-4 pb-4 pt-14 text-center"
          >
            <span className="inline-block rounded-full bg-cta px-4 py-1.5 font-serif text-base font-bold text-ink shadow-md">{v.label}</span>
            <span className="mt-1.5 block text-xs font-semibold text-white">📍 {v.city}</span>
          </div>
        </figure>
      ))}
    </div>
  );
}
