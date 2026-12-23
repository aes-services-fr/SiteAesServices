"use client";

import { useEffect, useRef, useState } from "react";
import type { GoogleReview } from "../lib/site";
import { GoogleG } from "./GoogleG";
import { StarIcon } from "./icons";

// Avis Google enregistrés dans content/avis-google.json : textes exacts, prénom et initiale.
// Aucune mention « vérifié » ou « certifié » : ce serait faux.
const COULEURS = ["#7b1fa2", "#00796b", "#c2185b", "#1967d2", "#5d4037", "#455a64"];

const moisAnnee = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

function ilYA(date: string) {
  const jours = Math.max(0, Math.floor((Date.now() - Date.parse(`${date}T12:00:00Z`)) / 86_400_000));
  if (jours < 7) return "cette semaine";
  if (jours < 30) return jours < 14 ? "il y a une semaine" : `il y a ${Math.floor(jours / 7)} semaines`;
  if (jours < 365) return jours < 60 ? "il y a un mois" : `il y a ${Math.floor(jours / 30.4)} mois`;
  return jours < 730 ? "il y a un an" : `il y a ${Math.floor(jours / 365)} ans`;
}

function Card({ r, couleur, depuis }: { r: GoogleReview; couleur: string; depuis: string }) {
  const [ouvert, setOuvert] = useState(false);
  const texte = useRef<HTMLParagraphElement>(null);
  const [coupe, setCoupe] = useState(false);

  // « Lire la suite » seulement si le texte dépasse vraiment, à toutes les largeurs.
  useEffect(() => {
    const el = texte.current;
    if (!el || ouvert) return;
    const ro = new ResizeObserver(() => setCoupe(el.scrollHeight > el.clientHeight + 2));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ouvert]);

  return (
    <article className="rounded-2xl bg-white px-5 pb-2 pt-5 shadow-[0_2px_10px_rgba(44,46,48,0.10)]">
      <header className="flex items-center gap-3">
        <span
          aria-hidden
          style={{ backgroundColor: couleur }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white"
        >
          {r.author.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate font-bold text-ink">{r.author}</span>
          <time dateTime={r.date} className="mt-0.5 block text-sm text-muted">
            {depuis}
          </time>
        </span>
        <GoogleG className="h-5 w-5 shrink-0 self-start" />
      </header>
      <div className="mt-3 flex gap-0.5 text-[#f5a623]" role="img" aria-label={`${r.rating} étoiles sur 5`}>
        {Array.from({ length: r.rating }).map((_, i) => (
          <StarIcon key={i} className="text-lg" />
        ))}
      </div>
      <p
        ref={texte}
        className={`mt-2 min-h-[7.5rem] whitespace-pre-line text-[15px] leading-6 text-ink ${ouvert ? "" : "line-clamp-5"}`}
      >
        {r.text}
      </p>
      <div className="h-11">
        {(coupe || ouvert) && (
          <button
            type="button"
            aria-expanded={ouvert}
            aria-label={`${ouvert ? "Réduire" : "Lire la suite de"} l'avis de ${r.author}`}
            onClick={() => setOuvert(!ouvert)}
            className="-ml-2 h-11 px-2 text-sm font-semibold text-accent hover:underline"
          >
            {ouvert ? "Réduire" : "Lire la suite"}
          </button>
        )}
      </div>
    </article>
  );
}

export function ReviewsCarousel({ reviews }: { reviews: GoogleReview[] }) {
  const piste = useRef<HTMLUListElement>(null);
  const [pret, setPret] = useState(false);
  const [bord, setBord] = useState({ debut: true, fin: false });

  useEffect(() => {
    setPret(true);
    const el = piste.current;
    if (!el) return;
    const lire = () =>
      setBord({ debut: el.scrollLeft < 8, fin: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    lire();
    el.addEventListener("scroll", lire, { passive: true });
    window.addEventListener("resize", lire);
    return () => {
      el.removeEventListener("scroll", lire);
      window.removeEventListener("resize", lire);
    };
  }, []);

  if (reviews.length === 0) return null;

  const defiler = (sens: 1 | -1) => {
    const el = piste.current;
    if (!el) return;
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: sens * el.clientWidth * 0.9, behavior: calme ? "auto" : "smooth" });
  };
  const fleche =
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgba(44,46,48,0.14)] transition-opacity disabled:opacity-40";

  return (
    <div className="mt-8">
      <ul
        ref={piste}
        tabIndex={0}
        aria-label="Avis de mes clients"
        className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 items-start gap-4 overflow-x-auto px-4 pb-4 pt-1 text-left [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-2 lg:scroll-px-2 lg:px-2 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <li key={`${r.author}-${r.date}`} className="w-[86%] shrink-0 snap-start sm:w-[47%] lg:w-[calc((100%-2rem)/3)]">
            <Card r={r} couleur={COULEURS[i % COULEURS.length]} depuis={pret ? ilYA(r.date) : moisAnnee(r.date)} />
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-center gap-4">
        <button type="button" aria-label="Avis précédents" disabled={bord.debut} onClick={() => defiler(-1)} className={fleche}>
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <p className="text-sm text-ink-soft">Sélection de {reviews.length} avis publiés sur Google</p>
        <button type="button" aria-label="Avis suivants" disabled={bord.fin} onClick={() => defiler(1)} className={fleche}>
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
