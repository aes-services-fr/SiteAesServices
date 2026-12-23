"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Avis Google affichés par Trustindex. Deux précautions :
// 1. le module n'est chargé qu'à l'approche de la section, pour ne pas consommer un
//    affichage du forfait à chaque visite ;
// 2. si Trustindex renvoie son message de forfait épuisé, ou ne répond pas, les avis
//    enregistrés dans le site (children) prennent le relais. Dès que Trustindex
//    fonctionne de nouveau, il revient tout seul.
export function TrustindexWidget({ widgetId, children }: { widgetId: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [secours, setSecours] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let actif = true;

    const charger = () => {
      if (!actif || el.querySelector("script")) return;
      const s = document.createElement("script");
      s.src = `https://cdn.trustindex.io/loader.js?${widgetId}`;
      s.async = true;
      s.onerror = () => actif && setSecours(true);
      el.appendChild(s);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        charger();
      },
      { rootMargin: "600px 0px" },
    );

    // Vérification dès l'ouverture : les avis de secours prennent leur place avant que
    // le visiteur ne descende, et la page ne bouge pas pendant son défilement.
    fetch(`https://cdn.trustindex.io/widgets/${widgetId.slice(0, 2)}/${widgetId}/content.html`, {
      signal: AbortSignal.timeout(6000),
    })
      .then((res) => (res.ok ? res.text() : ""))
      .then((html) => {
        if (!actif) return;
        // Un vrai module contient « ti-widget » ; le message de forfait épuisé, non.
        if (html.includes("ti-widget")) io.observe(el);
        else setSecours(true);
      })
      .catch(() => actif && setSecours(true));

    return () => {
      actif = false;
      io.disconnect();
    };
  }, [widgetId]);

  if (secours) return <>{children}</>;
  return <div ref={box} className="mt-10 min-h-[12rem] text-left" />;
}
