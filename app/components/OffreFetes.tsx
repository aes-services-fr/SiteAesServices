"use client";

import { useEffect, useState } from "react";
import { site } from "../lib/site";
import { BookingButton } from "./BookingButton";
import { OFFRE_FIN, setOffre } from "../lib/offre";

// Offre commerciale de fin d'année : une ligne tout en haut de l'accueil, qui mène au détail
// placé juste avant le formulaire. Se retire toute seule à la date OFFRE_FIN
// (app/lib/offre.ts) : la page d'accueil ne l'inclut plus, et ce minuteur la masque pour les
// visiteurs déjà sur le site.
function useOffreFinie() {
  const [finie, setFinie] = useState(false);
  useEffect(() => {
    const verifier = () => setFinie(Date.now() >= OFFRE_FIN);
    verifier();
    const t = setInterval(verifier, 30_000);
    return () => clearInterval(t);
  }, []);
  return finie;
}

export function OffreLigne() {
  if (useOffreFinie()) return null;
  return (
    <p className="fond-vert px-4 py-1.5 text-center text-[13px] leading-snug text-ink sm:text-sm">
      10&nbsp;% de remise sur vos travaux de peinture jusqu&apos;au 31&nbsp;décembre.{" "}
      <a href="#offre-fetes" className="inline-block whitespace-nowrap py-1.5 font-semibold text-cta underline-offset-4 hover:underline">
        En profiter&nbsp;›
      </a>
    </p>
  );
}

const CONDITIONS = [
  "Remise de 10 % appliquée sur le total de votre devis.",
  "Devis accepté, signé et acompte versé au plus tard le 31 décembre 2026.",
  "Devis signé à votre domicile : aucun acompte avant 7 jours, la remise vous reste acquise.",
  "Valable sur les nouveaux devis, à Bourges et 30 km autour.",
  "Non cumulable avec une autre offre ou remise en cours.",
];

export function OffreFetes() {
  if (useOffreFinie()) return null;
  return (
    <section id="offre-fetes" className="bg-white px-3 py-10 text-center sm:px-6 sm:py-20">
      <div className="fond-vert mx-auto max-w-6xl rounded-3xl px-5 py-14 sm:rounded-[2rem] sm:px-10 sm:py-20">
        <h2 className="titre text-ink">
          <span className="block text-cta">-10&nbsp;%</span>
          jusqu&apos;au 31&nbsp;décembre
        </h2>
        <p className="sous-titre mx-auto mt-6 max-w-2xl text-ink-soft">
          Profitez des fêtes pour lancer votre projet : peinture intérieure, ratissage, bandes à
          placo, pose de sol ou déco complète. Devis gratuit, réponse sous 24&nbsp;h.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
          <BookingButton source="offre_fetes" action="form" className="!px-5 !py-4 sm:!px-8 sm:!text-lg" onClick={() => setOffre(true)}>
            Demander mon devis avec&nbsp;-10&nbsp;%
          </BookingButton>
          <BookingButton source="offre_fetes" action="phone" variant="link" className="!text-lg">
            Appeler le {site.phoneDisplay}&nbsp;›
          </BookingButton>
        </div>
        <ul className="mx-auto mt-10 max-w-2xl space-y-1 text-sm text-muted">
          {CONDITIONS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
