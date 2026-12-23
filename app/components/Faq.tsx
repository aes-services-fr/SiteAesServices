"use client";

import { useMemo, useState } from "react";
import { faqs, site } from "../lib/site";
import { ChevronDownIcon } from "./icons";

const ICONS = ["💶", "🏠", "📍", "⏱️", "🎨", "📅", "🛡️", "✨"];

const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Accordéon avec recherche. Toutes les réponses restent dans le DOM (SEO, JSON-LD FAQPage) ;
// l'ouverture/fermeture est une simple transition CSS.
export function Faq({
  items: source = faqs,
  embedded = false,
}: {
  items?: { q: string; a: string }[];
  embedded?: boolean;
} = {}) {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = norm(query.trim());
    return source.map((f, i) => ({ ...f, i, hidden: q !== "" && !norm(f.q + " " + f.a).includes(q) }));
  }, [query, source]);
  const shown = items.filter((x) => !x.hidden).length;

  return (
    <section id={embedded ? undefined : "faq"} className={embedded ? "py-2" : "bg-bg-soft py-20"}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Recherche */}
        <div className={`relative mb-10 rounded-full ${embedded ? "hidden" : "-mt-14"} bg-white p-2 shadow-xl shadow-accent/20 ring-1 ring-accent/15`}>
          <label htmlFor="faq-search" className="sr-only">
            Rechercher dans les questions
          </label>
          <span aria-hidden className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-xl">🔎</span>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cherchez un mot : prix, délai, matériaux…"
            className="w-full rounded-full bg-transparent py-3.5 pl-14 pr-5 text-base text-ink placeholder:text-ink-soft/60 focus:outline-none"
          />
        </div>

        <div className="space-y-4">
          {items.map((f) => {
            if (f.hidden) return null;
            const isOpen = open === f.i || (query.trim() !== "" && shown <= 2);
            return (
              <div
                key={f.i}
                className={`overflow-hidden rounded-3xl bg-white shadow-lg shadow-accent/10 transition-all duration-300 ${
                  isOpen ? "scale-[1.015] ring-2 ring-accent" : "ring-1 ring-accent/10 hover:-translate-y-0.5 hover:shadow-xl"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(open === f.i ? null : f.i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      aria-hidden
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl transition-colors ${
                        isOpen ? "bg-cta shadow-md" : "bg-sage-soft"
                      }`}
                    >
                      {ICONS[f.i % ICONS.length]}
                    </span>
                    <span className="flex-1 text-base font-bold text-ink sm:text-lg">{f.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                        isOpen ? "rotate-180 bg-accent text-white" : "bg-sage-soft text-accent"
                      }`}
                    >
                      <ChevronDownIcon />
                    </span>
                  </button>
                </h3>
                <div className="faq-grid" data-open={isOpen}>
                  <div>
                    <p className="mx-5 mb-5 rounded-2xl bg-sage-soft px-5 py-4 text-base leading-relaxed text-ink sm:mx-6">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          {shown === 0 && (
            <p className="rounded-3xl bg-white p-8 text-center text-ink-soft shadow-lg">
              Aucune question ne correspond. Appelez-moi, je vous réponds directement.
            </p>
          )}
        </div>

        {/* Autre question */}
        {!embedded && (
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] p-8 text-center text-white shadow-2xl shadow-accent/25">
          <p className="font-serif text-2xl font-bold sm:text-3xl">
            Une autre <span className="text-cta">question ?</span>
          </p>
          <p className="mx-auto mt-2 max-w-md text-white/85">
            Appelez-moi ou demandez votre devis gratuit : je vous réponds rapidement.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${site.phone}`}
              className="rounded-full bg-cta px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-105"
            >
              📞 Appeler le {site.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white/10 px-7 py-3.5 text-sm font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/20"
            >
              Demander un devis gratuit
            </a>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
