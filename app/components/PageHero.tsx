import type { ReactNode } from "react";
import { typo } from "../lib/typo";

// Haut des pages internes : grand titre centré sur fond blanc, une phrase, puis `children`.
// `texte` = titre d'un seul tenant : sa fin passe en vert, sans changer un mot.
export function PageHero({
  title,
  accent,
  texte,
  sur,
  intro,
  note,
  children,
}: {
  title?: string;
  accent?: string;
  texte?: string;
  sur?: ReactNode;
  intro?: string;
  note?: string;
  children?: ReactNode;
}) {
  const [debut, fin] = texte ? couper(texte) : [title ?? "", accent ? ` ${accent}` : ""];
  // Le deux-points reste collé au mot qui le précède.
  const deux = debut.endsWith(" :");
  const coupe = debut.lastIndexOf(" ", debut.length - 3) + 1;
  return (
    <section className="bg-bg px-5 pb-10 pt-10 text-center sm:px-6 sm:pb-16 sm:pt-16">
      <div className="animate-rise mx-auto max-w-5xl">
        {sur && <p className="mb-4 text-base font-semibold text-ink-soft sm:text-lg">{sur}</p>}
        <h1 className={`${texte && texte.length > 55 ? "titre-moyen" : "titre"} text-ink`}>
          {deux ? (
            <>
              {debut.slice(0, coupe)}
              <span className="whitespace-nowrap">{debut.slice(coupe)}</span>
            </>
          ) : (
            debut
          )}
          <span className="text-accent">{fin}</span>
        </h1>
        {intro && <p className="sous-titre mx-auto mt-6 max-w-3xl text-ink-soft">{typo(intro)}</p>}
        {note && <p className="mx-auto mt-4 max-w-2xl text-balance text-base text-muted">{typo(note)}</p>}
        {children}
      </div>
    </section>
  );
}

function couper(t: string): [string, string] {
  const i = t.indexOf(" : ");
  if (i > 0) return [t.slice(0, i + 2), t.slice(i + 2)];
  const j = t.indexOf(" à ");
  return j > 0 ? [t.slice(0, j), t.slice(j)] : [t, ""];
}
