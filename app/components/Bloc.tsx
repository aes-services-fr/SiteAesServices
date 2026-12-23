import type { ReactElement, ReactNode } from "react";
import { typo } from "../lib/typo";

// Partie de page : grand titre centré (fin du titre en vert), phrase d'introduction, contenu.
// Le fond est donné par <Alterne> ou par le bloc qui l'entoure.
export function Bloc({
  id,
  titre,
  accent,
  sous,
  etroit,
  children,
}: {
  id?: string;
  titre: string;
  accent?: string;
  sous?: ReactNode;
  etroit?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="px-5 py-16 sm:px-6 sm:py-28">
      <div className={`mx-auto ${etroit ? "max-w-3xl" : "max-w-6xl"}`}>
        <h2 className="titre text-center text-ink">
          {titre} {accent && <span className="text-accent">{accent}</span>}
        </h2>
        {sous && <p className="sous-titre mx-auto mt-5 max-w-3xl text-center text-ink-soft">{typeof sous === "string" ? typo(sous) : sous}</p>}
        {children && <div className="mt-10 sm:mt-16">{children}</div>}
      </div>
    </section>
  );
}

// Fonds de page : les parties nommées dans `verts` sont sur le grand aplat vert de la charte,
// les autres alternent blanc et vert clair. La première est blanche (le haut de page est teinté)
// et la dernière aussi (le bloc contact qui suit est teinté).
export function Alterne({ parties, verts }: { parties: (ReactElement | false)[]; verts: string[] }) {
  const pleines = parties.filter((p) => p !== false);
  const estVert = (i: number) => verts.includes(String(pleines[i]?.key));
  const dernierVert = pleines.findLastIndex((_, i) => estVert(i));
  let rang = 0;
  return pleines.map((p, i) => {
    let fond = "fond-vert";
    if (estVert(i)) rang = 0;
    else {
      const blanc = i > dernierVert ? (pleines.length - i) % 2 === 1 : rang % 2 === 0;
      fond = blanc ? "bg-white" : "bg-bg";
      rang++;
    }
    return (
      <div key={p.key} className={fond}>
        {p}
      </div>
    );
  });
}
