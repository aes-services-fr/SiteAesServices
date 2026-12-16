"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "../lib/asset";

type Photo = { src: string; alt: string };

// Grille de photos de chantier + visionneuse plein écran.
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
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
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Agrandir : ${p.alt}`}
              className="group relative block w-full overflow-hidden rounded-3xl shadow-lg shadow-accent/15 ring-1 ring-accent/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(p.src)}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-700 group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/15" />
            </button>
          </li>
        ))}
      </ul>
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
