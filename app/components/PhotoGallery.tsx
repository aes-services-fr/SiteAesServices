"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";

type Photo = { src: string; alt: string };

// Grille de photos de chantier + visionneuse plein écran.
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const strip = useRef<HTMLUListElement>(null);
  const scrollBy = (d: number) => {
    const el = strip.current;
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const cur = open !== null ? photos[open] : null;

  return (
    <>
      <div className="relative">
        <ul
          ref={strip}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-5 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((p, i) => (
            <li key={p.src} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31%]">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Agrandir : ${p.alt}`}
                className="group relative block w-full rounded-[1.7rem] bg-white p-1.5 shadow-lg shadow-accent/15 ring-1 ring-accent/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-cta"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.3rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(p.src)}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1b3417]/35 via-transparent to-transparent" />
                  <span aria-hidden className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-cta text-ink shadow-lg ring-2 ring-white transition-transform duration-300 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5 5M10.5 8v5M8 10.5h5" /></svg>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Photos précédentes" onClick={() => scrollBy(-1)} className="absolute -left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg ring-2 ring-white transition-transform hover:scale-110 sm:flex">‹</button>
        <button type="button" aria-label="Photos suivantes" onClick={() => scrollBy(1)} className="absolute -right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg ring-2 ring-white transition-transform hover:scale-110 sm:flex">›</button>
      </div>
      {cur && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo du chantier"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#16260f]/95 p-4"
          onClick={close}
        >
          <button type="button" onClick={close} aria-label="Fermer" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25">×</button>
          <button type="button" aria-label="Photo précédente" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg">‹</button>
          <button type="button" aria-label="Photo suivante" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg">›</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(cur.src)} alt={cur.alt} onClick={(e) => e.stopPropagation()} className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-2xl" />
        </div>
      )}
    </>
  );
}
