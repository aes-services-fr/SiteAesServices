"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { categories } from "../lib/realisations-categories";
import { pageSlugByService } from "../lib/pages-locales";
import { Bande } from "./Bande";
import { Photo } from "./Photo";
import { Visionneuse } from "./Visionneuse";

function pageFor(category: string): string {
  const id = category === "Extérieur" ? "peinture-exterieure" : "mise-en-peinture";
  const s = pageSlugByService[id];
  return s ? `/${s}/` : "/";
}

const lien = "inline-flex min-h-11 items-center text-lg font-semibold text-accent underline-offset-4 hover:underline";

// Une partie par pièce : titre, bande de photos, lien vers la prestation.
export function RealisationsExplorer() {
  const [ouverte, setOuverte] = useState<{ cat: number; i: number } | null>(null);
  const fermer = useCallback(() => setOuverte(null), []);
  const avancer = useCallback(
    (d: number) =>
      setOuverte((o) => {
        if (!o) return o;
        const n = categories[o.cat].items.length;
        return { cat: o.cat, i: (o.i + d + n) % n };
      }),
    [],
  );
  const photo = ouverte ? categories[ouverte.cat].items[ouverte.i] : null;

  return (
    <>
      {categories.map((c, idx) => (
        <section
          key={c.id}
          id={c.id}
          className={`scroll-mt-16 overflow-hidden px-5 py-14 sm:px-6 sm:py-24 ${idx % 2 ? "bg-bg" : "bg-white"}`}
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 sm:mb-10">
              <h2 className="titre-moyen text-ink">
                {c.name}&nbsp;: <span className="text-accent">mes chantiers</span>
              </h2>
              <p className="text-lg text-ink-soft">
                {c.count} photo{c.count > 1 ? "s" : ""}
              </p>
            </div>
            <Bande quoi={`Photos, ${c.name}`}>
              {c.items.map((img, i) => (
                <li key={img.src} className="w-[72%] shrink-0 snap-start sm:w-[36%] lg:w-[23.7%]">
                  <button
                    type="button"
                    onClick={() => setOuverte({ cat: idx, i })}
                    aria-label={`Agrandir : ${img.alt}`}
                    className="group block aspect-[3/4] w-full overflow-hidden rounded-3xl bg-bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                  >
                    <Photo
                      src={img.src}
                      sizes="(min-width: 1152px) 273px, (min-width: 640px) 36vw, 72vw"
                      ratio={3 / 4}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                </li>
              ))}
            </Bande>
            <p className="mt-5 text-center">
              <Link href={pageFor(c.name)} className={lien}>
                Voir la prestation&nbsp;›
              </Link>
            </p>
          </div>
        </section>
      ))}

      {photo && (
        <Visionneuse photo={photo} fermer={fermer} avancer={avancer}>
          <span className="text-center text-lg font-bold text-ink">
            {photo.category}
            <Link href={pageFor(photo.category)} className="block py-1 text-base font-semibold text-accent underline-offset-4 hover:underline">
              Découvrir la prestation&nbsp;›
            </Link>
          </span>
        </Visionneuse>
      )}
    </>
  );
}
