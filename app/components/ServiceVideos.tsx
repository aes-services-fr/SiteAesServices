"use client";

import { useEffect, useRef } from "react";
import { asset } from "../lib/asset";
import { Bande } from "./Bande";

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
    <Bande quoi="Vidéos" centre>
      {clips.map((v, i) => (
        <li key={v.src} className="w-[72%] shrink-0 snap-start sm:w-[36%] lg:w-[23.7%]">
          <figure>
            <video
              ref={(el) => {
                refs.current[i] = el;
                if (el) el.defaultPlaybackRate = v.speed;
              }}
              onLoadedMetadata={(e) => {
                e.currentTarget.playbackRate = v.speed;
              }}
              className="aspect-[9/16] w-full rounded-3xl bg-bg-soft object-cover"
              poster={asset(v.poster)}
              muted
              loop
              playsInline
              preload="none"
              aria-label={v.alt}
            >
              <source src={asset(v.src)} type="video/mp4" />
            </video>
            <figcaption className="mt-4 text-center">
              <span className="block text-lg font-bold text-ink">{v.label}</span>
              <span className="block text-base text-ink-soft">{v.city}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </Bande>
  );
}
