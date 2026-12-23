"use client";

import { useEffect, useState } from "react";
import { site } from "../lib/site";
import { BookingButton } from "./BookingButton";
import { OFFRE_FIN, setOffre } from "../lib/offre";
import { SparkleIcon, CheckIcon } from "./icons";

// Offre commerciale de fin d'année, juste sous la bannière principale.
// Se retire toute seule à la date OFFRE_FIN (app/lib/offre.ts) : la page d'accueil ne
// l'inclut plus, et ce minuteur la masque pour les visiteurs déjà sur le site.
export function OffreFetes() {
  const [finie, setFinie] = useState(false);

  useEffect(() => {
    const verifier = () => setFinie(Date.now() >= OFFRE_FIN);
    verifier();
    const t = setInterval(verifier, 30_000);
    return () => clearInterval(t);
  }, []);

  if (finie) return null;

  return (
    <section id="offre-fetes" className="bg-bg-soft px-4 py-10 sm:px-6 sm:py-14">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] px-6 py-8 text-bg shadow-xl shadow-accent/25 ring-4 ring-cta sm:px-10 sm:py-10">
        {/* Décor : cercles doux */}
        <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <span aria-hidden className="pointer-events-none absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-white/5" />

        <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:gap-10 lg:text-left">
          {/* Pastille -10 % */}
          <div className="flex h-36 w-36 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full bg-cta text-ink shadow-lg shadow-black/25 ring-4 ring-white sm:h-44 sm:w-44">
            <span className="font-serif text-5xl font-bold leading-none sm:text-6xl">-10&nbsp;%</span>
            <span className="mt-1 text-xs font-bold uppercase tracking-wide sm:text-sm">sur votre devis</span>
          </div>

          <div className="flex-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/30">
              <SparkleIcon className="text-base text-cta" />
              Offre de fin d&apos;année
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
              10&nbsp;% de remise sur vos travaux de peinture{" "}
              <span className="text-cta">jusqu&apos;au 31 décembre</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base text-bg/90 sm:text-lg">
              Profitez des fêtes pour lancer votre projet : peinture intérieure, ratissage, bandes à placo,
              pose de sol ou déco complète. Devis gratuit sous 24&nbsp;h, un seul interlocuteur du début à la fin.
            </p>

            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <BookingButton source="offre_fetes" action="form" variant="primary" withArrow onClick={() => setOffre(true)}>
                Demander mon devis avec -10&nbsp;%
              </BookingButton>
              <BookingButton
                source="offre_fetes"
                action="phone"
                variant="ghost"
                withIcon
                className="!text-bg !ring-white/30 hover:!bg-white/10"
              >
                Appeler le {site.phoneDisplay}
              </BookingButton>
            </div>
          </div>
        </div>

        {/* Conditions */}
        <ul className="relative mt-7 grid gap-x-8 gap-y-1.5 border-t border-white/20 pt-4 text-xs text-bg/80 sm:grid-cols-2">
          {[
            "Remise de 10 % appliquée sur le total de votre devis.",
            "Devis accepté, signé et acompte versé au plus tard le 31 décembre 2026.",
            "Valable sur les nouveaux devis, à Bourges et 30 km autour.",
            "Non cumulable avec une autre offre ou remise en cours.",
          ].map((c) => (
            <li key={c} className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 shrink-0 text-cta" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
