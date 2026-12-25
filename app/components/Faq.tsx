"use client";

import { useMemo, useState } from "react";
import { faqs } from "../lib/site";
import { Boutons } from "./Boutons";
import { typo } from "../lib/typo";
import { ChevronDownIcon } from "./icons";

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
    <>
    <section id={embedded ? undefined : "faq"} className={embedded ? undefined : "bg-white px-5 py-14 sm:px-6 sm:py-24"}>
      <div className="mx-auto max-w-3xl">
        {!embedded && (
          <div className="mb-10">
            <label htmlFor="faq-search" className="sr-only">
              Rechercher dans les questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cherchez : prix, délai…"
              className="min-h-14 w-full rounded-full border border-[#aab3a5] bg-white px-6 text-lg text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        )}

        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => {
            if (f.hidden) return null;
            const isOpen = open === f.i || (query.trim() !== "" && shown <= 2);
            return (
              <div key={f.i}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(open === f.i ? null : f.i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-5 py-6 text-left hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="flex-1 text-xl font-bold leading-snug sm:text-2xl">{typo(f.q)}</span>
                    <ChevronDownIcon
                      className={`shrink-0 text-2xl text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div className="faq-grid" data-open={isOpen}>
                  <div>
                    <p className="pb-7 pr-6 text-lg leading-relaxed text-ink-soft sm:pr-12">{typo(f.a)}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {shown === 0 && (
            <p className="py-8 text-center text-lg text-ink-soft">
              Aucune question ne correspond. Appelez-moi, je vous réponds directement.
            </p>
          )}
        </div>

      </div>
    </section>
    {!embedded && (
      <section className="fond-vert px-5 py-16 text-center sm:px-6 sm:py-28">
        <p className="titre font-bold text-ink">
          Une autre <span className="text-accent">question ?</span>
        </p>
        <p className="sous-titre mx-auto mt-5 max-w-xl text-ink-soft">
          Appelez-moi ou demandez votre devis gratuit : je vous réponds sous 24&nbsp;h.
        </p>
        <Boutons source="faq" className="mt-8" />
      </section>
    )}
    </>
  );
}
