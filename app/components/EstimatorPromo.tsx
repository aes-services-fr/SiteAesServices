"use client";

import Link from "next/link";
import { trackEvent } from "../lib/analytics";

// Encart « Estimer mon devis » de l'accueil, à côté des prestations.
export function EstimatorPromo() {
  return (
    <aside
      aria-label="Estimer le budget de mes travaux"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-[color-mix(in_srgb,var(--color-accent)_70%,black)] p-6 text-white shadow-lg"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10"
      />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <rect x="8" y="6" width="8" height="3.5" rx="0.8" />
          <path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" strokeWidth="2.4" />
        </svg>
      </span>
      <p className="relative mt-4 text-sm font-semibold uppercase tracking-wide text-accent-soft">
        Gratuit · 2 minutes
      </p>
      <h3 className="relative mt-1 font-serif text-2xl font-bold leading-tight">
        Estimez le budget de vos travaux
      </h3>
      <p className="relative mt-2 text-sm text-white/85">
        Indiquez votre pièce et vos surfaces : obtenez tout de suite une fourchette de prix TTC, sans
        laisser vos coordonnées.
      </p>
      <Link
        href="/estimation-devis/"
        onClick={() => trackEvent("estimator_promo_click")}
        className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-sm font-semibold text-noir transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
      >
        Estimer mon devis
        <span aria-hidden>→</span>
      </Link>
      <p className="relative mt-3 text-xs text-white/70">Estimation indicative, devis officiel gratuit sur demande.</p>
    </aside>
  );
}
