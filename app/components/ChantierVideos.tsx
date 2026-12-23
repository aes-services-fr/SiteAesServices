"use client";

import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { chantierVideos } from "../lib/site";
import { asset } from "../lib/asset";
import { Fleche } from "./Fleche";

// "AES SERVICES à l'œuvre" : short vertical clips of Sébastien on site.
// Autoplay, looped and 100% muted (the source files have no audio track),
// and only the clips currently on screen play — the others stay paused so the
// page stays light on mobile. One swipeable row.
type Clip = (typeof chantierVideos)[number];

function VideoRow({ clips }: { clips: Clip[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: clips.length > 3, align: "start" });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Play a clip only while it is at least half visible; pause it otherwise.
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: [0, 0.5, 1] },
    );

    for (const v of videoRefs.current) if (v) observer.observe(v);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {clips.map((v, i) => (
            <figure
              key={v.src}
              className="min-w-0 flex-[0_0_72%] px-1.5 sm:flex-[0_0_36%] sm:px-2.5 lg:flex-[0_0_min(24%,22rem)]"
            >
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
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
          ))}
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <Fleche sens="gauche" label="Vidéo précédente" onClick={scrollPrev} />
        <Fleche sens="droite" label="Vidéo suivante" onClick={scrollNext} />
      </div>
    </div>
  );
}

export function ChantierVideos() {
  if (chantierVideos.length === 0) return null;
  return (
    <section id="en-chantier" className="overflow-hidden bg-bg py-20 sm:py-32">
      <h2 className="titre px-5 text-center text-ink">
        AES SERVICES <span className="text-accent">à l&apos;œuvre</span>
      </h2>
      <div className="mt-10 sm:mt-16">
        <VideoRow clips={chantierVideos} />
      </div>
    </section>
  );
}
