import type { ReactNode } from "react";

// Bandeau titre commun aux pages internes : dégradé vert du site, titre centré
// avec un mot mis en valeur en orange, trait doré, texte d'introduction.
export function PageHero({
  title,
  accent,
  intro,
  note,
  wide,
  compact,
  children,
}: {
  title: string;
  accent: string;
  intro: string;
  note?: string;
  wide?: boolean;
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`relative overflow-hidden bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] text-center text-white ${compact ? "py-10 sm:py-12" : "py-20 sm:py-28"}`}>
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cta/10" />
      <div className={`relative mx-auto px-4 sm:px-6 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <h1 className={`font-serif text-4xl font-bold leading-tight ${wide ? "sm:text-5xl lg:whitespace-nowrap lg:text-6xl" : "sm:text-6xl"}`}>
          {title} <span className="text-cta">{accent}</span>
        </h1>
        <span aria-hidden className="mx-auto mt-4 block h-1 w-20 rounded-full bg-cta" />
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">{intro}</p>
        {note && <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70">{note}</p>}
        {children}
      </div>
    </section>
  );
}
