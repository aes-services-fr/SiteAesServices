"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { gallery, galleryCategories, type GalleryCategory } from "../lib/site";
import { asset } from "../lib/asset";
import { pageSlugByService } from "../lib/pages-locales";

type Filter = "Tout" | GalleryCategory;
const PAGE_SIZE = 18;

// Catégories avec nombre de photos et photo de couverture (la plus récente).
const categories = galleryCategories
  .map((c) => {
    const items = gallery.filter((g) => g.category === c);
    return { name: c, count: items.length, cover: items[items.length - 1]?.src };
  })
  .filter((c) => c.count > 0)
  .sort((a, b) => b.count - a.count);

function pageFor(category: string): string {
  const id = category === "Extérieur" ? "peinture-exterieure" : "mise-en-peinture";
  const slug = pageSlugByService[id];
  return slug ? `/${slug}/` : "/";
}

export function RealisationsExplorer() {
  const [filter, setFilter] = useState<Filter>("Tout");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState<number | null>(null);

  // Les plus récentes d'abord.
  const items = useMemo(() => {
    const all = [...gallery].reverse();
    return filter === "Tout" ? all : all.filter((g) => g.category === filter);
  }, [filter]);

  const choose = useCallback((f: Filter, scroll = false) => {
    setFilter(f);
    setVisible(PAGE_SIZE);
    if (scroll) document.getElementById("galerie")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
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

  const current = open !== null ? items[open] : null;

  return (
    <>
      {/* Explorer par pièce */}
      <section className="bg-bg py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
              Explorez par <span className="text-accent">type de pièce</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
              Choisissez une pièce pour voir les chantiers qui lui correspondent.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {categories.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => choose(c.name, true)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl text-left shadow-lg shadow-accent/15 ring-1 ring-accent/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(c.cover!)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1f3a1b]/85 via-[#1f3a1b]/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-5">
                    <span className="font-serif text-xl font-bold text-white sm:text-2xl">{c.name}</span>
                    <span className="rounded-full bg-cta px-3 py-1 text-xs font-bold text-ink">
                      {c.count} photo{c.count > 1 ? "s" : ""}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Galerie */}
      <section id="galerie" className="scroll-mt-20 bg-bg-soft py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
              Tous nos <span className="text-accent">chantiers</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
          </div>

          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {(["Tout", ...categories.map((c) => c.name)] as Filter[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => choose(c)}
                aria-pressed={filter === c}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  filter === c
                    ? "bg-accent text-white shadow-md shadow-accent/30"
                    : "bg-white text-ink ring-1 ring-accent/25 hover:bg-sage-soft"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
            {items.slice(0, visible).map((img, i) => (
              <li key={img.src} className="mb-3 break-inside-avoid sm:mb-4">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl shadow-md ring-1 ring-accent/10"
                  aria-label={`Agrandir : ${img.alt}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(img.src)}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink shadow">
                    {img.category}
                  </span>
                  <span aria-hidden className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/15" />
                </button>
              </li>
            ))}
          </ul>

          {visible < items.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full bg-cta px-8 py-3.5 text-sm font-bold text-ink shadow-md transition-transform hover:scale-105"
              >
                Voir plus de réalisations
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {current && (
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
          {items.length > 1 && (
            <>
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
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(current.src)}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink">{current.category}</span>
            <Link
              href={pageFor(current.category)}
              className="rounded-full bg-cta px-5 py-2 text-sm font-bold text-ink"
            >
              Découvrir la prestation
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
