"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { services } from "../lib/site";
import { pageSlugByService } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { BookingButton } from "./BookingButton";

// Une pastille par prestation : vidéo de Sébastien au travail, ralentie pour bien voir le geste,
// avec uniquement le nom de la prestation. Un clic ouvre la page de la prestation.
// Pas de vidéo pour une prestation = l'image fixe sert de pastille en attendant.
// Fichiers : /public/videos/prestations/<id>.mp4 (+ .jpg pour l'image fixe).
// Vitesse de lecture des pastilles (0.25 = quatre fois plus lent que le fichier).
const PASTILLE_SPEED = 0.25;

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
    <section id="prestations" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
          Découvrez <span className="text-accent">mes prestations</span>
        </h2>
        <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
      </div>

      <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
        {services.filter((s) => s.id !== "peinture-exterieure").map((s, i) => {
          const slug = pageSlugByService[s.id];
          const cfg = PASTILLES[s.id] ?? { video: false };
          const poster = asset(`/videos/prestations/${s.id}.jpg`);
          return (
            <li key={s.id} className="w-[calc(33.333%-0.45rem)] sm:w-[calc(33.333%-0.7rem)] lg:w-[calc(20%-0.8rem)]">
              <Link
                href={slug ? `/${slug}/` : "#contact"}
                aria-label={s.title}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-ink shadow-sm ring-1 ring-accent/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {cfg.video ? (
                  <video
                    ref={(el) => {
                      refs.current[i] = el;
                      if (el) el.defaultPlaybackRate = PASTILLE_SPEED;
                    }}
                    onLoadedMetadata={(e) => {
                      e.currentTarget.playbackRate = PASTILLE_SPEED;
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

      <div className="relative mt-12 flex flex-col items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] p-6 text-center text-white shadow-xl shadow-accent/25 sm:flex-row sm:justify-between sm:p-8 sm:text-left">
        <p className="font-serif text-xl font-bold sm:text-2xl">
          Un projet en tête ? Recevez votre devis gratuit.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <BookingButton source="services_top" action="form" variant="primary" withArrow>
            Demander un devis gratuit
          </BookingButton>
          <Link
            href="/estimation-devis/"
            onClick={() => trackEvent("estimator_promo_click")}
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold text-white ring-1 ring-white/50 transition-colors hover:bg-white/10"
          >
            Estimer mon budget en 2 minutes
          </Link>
        </div>
      </div>
    </section>
  );
}
