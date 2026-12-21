"use client";

import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { chantierVideos } from "../lib/site";
import { asset } from "../lib/asset";

// "AES SERVICES à l'œuvre" : short vertical clips of Sébastien on site.
// Autoplay, looped and 100% muted (the source files have no audio track),
// and only the clips currently on screen play — the others stay paused so the
// page stays light on mobile. The clips are split over two swipeable rows.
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
        <div className="flex gap-4">
          {clips.map((v, i) => (
            <figure
              key={v.src}
              className="group relative aspect-[9/16] min-w-0 flex-[0_0_62%] overflow-hidden rounded-2xl border-[3px] border-cta bg-ink shadow-xl shadow-accent/20 sm:flex-[0_0_32%] lg:flex-[0_0_23%]"
            >
              <video
                ref={(el) => {
                  videoRefs.current[i] = el;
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
      </div>
      <div className="mt-5 flex justify-center gap-3">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Vidéo précédente"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-bold text-white shadow-md ring-2 ring-sage transition-transform hover:scale-105"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Vidéo suivante"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-bold text-white shadow-md ring-2 ring-sage transition-transform hover:scale-105"
        >
          ›
        </button>
      </div>
    </div>
  );
}

export function ChantierVideos() {
  if (chantierVideos.length === 0) return null;
  const half = Math.ceil(chantierVideos.length / 2);
  const rows = [chantierVideos.slice(0, half), chantierVideos.slice(half)];

  return (
    <section id="en-chantier" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
          AES SERVICES <span className="text-accent">à l&apos;œuvre</span>
        </h2>
        <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
      </div>

      <div className="space-y-6">
        {rows.map((clips, i) => (
          <VideoRow key={i} clips={clips} />
        ))}
      </div>
      
    </section>
  );
}
