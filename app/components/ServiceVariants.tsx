"use client";

import { useRef, useState } from "react";
import { Photo } from "./Photo";
import { BookingButton } from "./BookingButton";

type V = { icon: string; title: string; text: string; photos: { src: string; alt: string }[] };

// Pastilles de variantes (défilantes) : au clic, détail + photos correspondantes.
export function ServiceVariants({ variants, source }: { variants: V[]; source: string }) {
  const [sel, setSel] = useState(0);
  const strip = useRef<HTMLUListElement>(null);
  const scroll = (d: number) => strip.current?.scrollBy({ left: d * 300, behavior: "smooth" });
  const cur = variants[sel];
  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg sm:flex";

  return (
    <div>
      <div className="relative">
        <button type="button" aria-label="Précédent" onClick={() => scroll(-1)} className={`${arrow} -left-5`}>‹</button>
        <ul ref={strip} className="flex snap-x gap-3 overflow-x-auto px-1 py-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
          {variants.map((v, i) => {
            const on = i === sel;
            return (
              <li key={v.title} className="shrink-0 snap-start">
                <button
                  type="button"
                  onClick={() => setSel(i)}
                  aria-pressed={on}
                  className={`flex w-36 flex-col items-center gap-2 rounded-3xl px-3 py-5 text-center transition-all duration-300 sm:w-40 ${
                    on
                      ? "-translate-y-1 bg-accent text-white shadow-xl shadow-accent/35 ring-2 ring-cta"
                      : "bg-white text-ink shadow-md ring-1 ring-accent/15 hover:-translate-y-1 hover:bg-sage-soft"
                  }`}
                >
                  <span aria-hidden className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${on ? "bg-white/15" : "bg-sage-soft"}`}>
                    {v.icon}
                  </span>
                  <span className="text-sm font-bold leading-tight">{v.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" aria-label="Suivant" onClick={() => scroll(1)} className={`${arrow} -right-5`}>›</button>
      </div>

      <div key={cur.title} className="mt-6 rounded-[2rem] bg-white p-6 shadow-xl shadow-accent/10 ring-1 ring-accent/10 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cta text-3xl">{cur.icon}</span>
            <div>
              <h3 className="font-serif text-2xl font-bold text-accent">{cur.title}</h3>
              <p className="mt-1 max-w-xl text-ink-soft">{cur.text}</p>
            </div>
          </div>
          <BookingButton source={`${source}_${cur.title}`} action="form" variant="primary" withArrow>
            Demander un devis gratuit
          </BookingButton>
        </div>
        {cur.photos.length > 0 && (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {cur.photos.map((p) => (
              <li key={p.src} className="overflow-hidden rounded-2xl ring-1 ring-accent/10">
                <Photo src={p.src} sizes="(min-width: 1152px) 260px, (min-width: 640px) 23vw, 43vw" ratio={3 / 4} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
