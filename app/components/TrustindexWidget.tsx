"use client";

import { useEffect, useRef } from "react";

// Widget d'avis Google de Trustindex (affiche les vrais avis Google, mis à jour
// automatiquement). Le script officiel est ajouté dans le conteneur.
export function TrustindexWidget({ widgetId }: { widgetId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.querySelector("script")) return;
    const s = document.createElement("script");
    s.src = `https://cdn.trustindex.io/loader.js?${widgetId}`;
    s.defer = true;
    s.async = true;
    el.appendChild(s);
  }, [widgetId]);

  return <div ref={ref} className="mt-10 min-h-[12rem] text-left" />;
}
