"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { services } from "../lib/site";
import { pageSlugByService } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { BookingButton } from "./BookingButton";

// Une pastille par prestation : vidéo de Sébastien au travail, en accéléré,
// avec uniquement le nom de la prestation. Un clic ouvre la page de la prestation.
// Pas de vidéo pour une prestation = l'image fixe sert de pastille en attendant.
// Fichiers : /public/videos/prestations/<id>.mp4 (+ .jpg pour l'image fixe).
const PASTILLES: Record<string, { video: boolean }> = {
  "mise-en-peinture": { video: true },
  "ratissage-poncage": { video: true },
  "bandes-placo": { video: true },
  "decoration-couleur": { video: true },
  "peinture-exterieure": { video: false },
  "pose-de-sol": { video: true },
};

export function Services() {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  // Une vidéo ne joue que lorsqu'elle est visible à l'écran (page légère sur mobile).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.4 },
    );
    for (const v of refs.current) if (v) observer.observe(v);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="prestations" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          Prestations
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
          Des travaux de peinture soignés,
          <br />
          du sol au plafond
        </h2>
      </div>

      <ul className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:grid-cols-6">
        {services.map((s, i) => {
          const slug = pageSlugByService[s.id];
          const cfg = PASTILLES[s.id] ?? { video: false };
          const poster = asset(`/videos/prestations/${s.id}.jpg`);
          return (
            <li key={s.id}>
              <Link
                href={slug ? `/${slug}/` : "#contact"}
                aria-label={s.title}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-ink shadow-sm ring-1 ring-accent/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {cfg.video ? (
                  <video
                    ref={(el) => {
                      refs.current[i] = el;
                    }}
                    className="h-full w-full object-cover"
                    poster={poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden
                  >
                    <source
                      src={asset(`/videos/prestations/${s.id}.mp4`)}
                      type="video/mp4"
                    />
                  </video>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={poster}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-3 pb-3 pt-10 text-center font-serif text-sm font-bold leading-tight text-white sm:text-base"
                >
                  {s.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-col items-start gap-3 rounded-2xl bg-ink p-6 text-bg sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="font-serif text-xl font-semibold">
          Un projet en tête ? Recevez votre devis gratuit.
        </p>
        <BookingButton source="services_top" action="form" variant="primary" withArrow>
          Demander un devis
        </BookingButton>
      </div>
    </section>
  );
}
