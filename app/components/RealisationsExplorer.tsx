"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { categories, type Cat } from "../lib/realisations-categories";
import { asset } from "../lib/asset";
import { pageSlugByService } from "../lib/pages-locales";

function pageFor(category: string): string {
  const id = category === "Extérieur" ? "peinture-exterieure" : "mise-en-peinture";
  const s = pageSlugByService[id];
  return s ? `/${s}/` : "/";
}

function Strip({ cat, onOpen }: { cat: Cat; onOpen: (i: number) => void }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (d: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg shadow-accent/30 transition-transform hover:scale-110";
  return (
    <div className="relative">
      <button type="button" aria-label="Photos précédentes" onClick={() => scroll(-1)} className={`${arrow} -left-3 sm:-left-5`}>
        ‹
      </button>
      <ul
        ref={ref}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cat.items.map((img, i) => (
          <li key={img.src} className="w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[24%]">
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Agrandir : ${img.alt}`}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-3xl shadow-lg shadow-accent/15 ring-1 ring-accent/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(img.src)}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/15" />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" aria-label="Photos suivantes" onClick={() => scroll(1)} className={`${arrow} -right-3 sm:-right-5`}>
        ›
      </button>
    </div>
  );
}

export function RealisationsExplorer() {
  const [open, setOpen] = useState<{ cat: number; i: number } | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) =>
      setOpen((o) => {
        if (!o) return o;
        const n = categories[o.cat].items.length;
        return { cat: o.cat, i: (o.i + d + n) % n };
      }),
    [],
  );

  useEffect(() => {
    if (!open) return;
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

  const current = open ? categories[open.cat].items[open.i] : null;

  return (
    <>
      {/* Une section par pièce : bande de photos défilante */}
      {categories.map((c, idx) => (
        <section
          key={c.id}
          id={c.id}
          className={`scroll-mt-20 py-16 sm:py-20 ${idx % 2 === 0 ? "bg-bg" : "bg-sage-soft"}`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-cta px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                  {c.count} photo{c.count > 1 ? "s" : ""}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl">
                  {c.name} : <span className="text-accent">nos chantiers</span>
                </h2>
                <span aria-hidden className="mt-3 block h-1 w-14 rounded-full bg-cta" />
              </div>
              <Link
                href={pageFor(c.name)}
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-accent/30 transition-transform hover:scale-105"
              >
                Voir la prestation →
              </Link>
            </div>
            <Strip cat={c} onOpen={(i) => setOpen({ cat: idx, i })} />
          </div>
        </section>
      ))}

      {/* Lightbox */}
      {current && open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo du chantier"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#16260f]/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25"
          >
            ×
          </button>
          <button
            type="button"
            aria-label="Photo précédente"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Photo suivante"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg"
          >
            ›
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(current.src)}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink">{current.category}</span>
            <Link href={pageFor(current.category)} className="rounded-full bg-cta px-5 py-2 text-sm font-bold text-ink">
              Découvrir la prestation
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
