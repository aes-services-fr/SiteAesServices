"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Fleche } from "./Fleche";

// Bande à faire glisser au doigt ou avec les flèches. Les flèches disparaissent quand tout
// tient déjà à l'écran.
export function Bande({ quoi, centre, children }: { quoi: string; centre?: boolean; children: ReactNode }) {
  const piste = useRef<HTMLUListElement>(null);
  const [bord, setBord] = useState({ debut: true, fin: true });

  useEffect(() => {
    const el = piste.current;
    if (!el) return;
    const lire = () =>
      setBord({ debut: el.scrollLeft < 8, fin: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    lire();
    el.addEventListener("scroll", lire, { passive: true });
    const ro = new ResizeObserver(lire);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", lire);
      ro.disconnect();
    };
  }, []);

  const defiler = (sens: 1 | -1) => {
    const el = piste.current;
    if (!el) return;
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: sens * el.clientWidth * 0.85, behavior: calme ? "auto" : "smooth" });
  };

  return (
    <>
      <ul
        ref={piste}
        className={`relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 [&::-webkit-scrollbar]:hidden ${centre ? "[justify-content:safe_center]" : ""}`}
      >
        {children}
      </ul>
      {!(bord.debut && bord.fin) && (
        <div className="mt-6 flex justify-center gap-4">
          <Fleche sens="gauche" label={`${quoi} : précédent`} disabled={bord.debut} onClick={() => defiler(-1)} />
          <Fleche sens="droite" label={`${quoi} : suivant`} disabled={bord.fin} onClick={() => defiler(1)} />
        </div>
      )}
    </>
  );
}
