"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { chantierVideos, services, PRIX_NOTE, PRIX_NOTE_PEINTURE } from "../lib/site";
import { pageSlugByService } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { BookingButton } from "./BookingButton";

// Une vidéo accélérée de Sébastien au travail par prestation : les mêmes fichiers et la même
// vitesse que « AES SERVICES à l'œuvre » (chantierVideos). Un clic ouvre la page de la prestation.
// Cartes étroites, au format des vidéos (720 px de large) : l'image reste nette, sans agrandissement.
const ORDRE: { id: string; video: string; cadrage: string }[] = [
  { id: "mise-en-peinture", video: "/videos/mise-en-couleur.mp4", cadrage: "object-[50%_60%]" },
  { id: "ratissage-poncage", video: "/videos/ratissage.mp4", cadrage: "object-[50%_60%]" },
  { id: "bandes-placo", video: "/videos/jointage.mp4", cadrage: "object-[50%_70%]" },
  { id: "pose-de-sol", video: "/videos/pose-sol-couloir.mp4", cadrage: "object-[50%_80%]" },
  { id: "decoration-couleur", video: "/videos/peinture-combles.mp4", cadrage: "object-[50%_30%]" },
];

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
    <section id="prestations" className="bg-white px-5 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="titre text-center text-ink">
          Découvrez <span className="text-accent">mes prestations</span>
        </h2>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-9 sm:mt-16 sm:gap-x-5 sm:gap-y-12">
          {ORDRE.map(({ id, video, cadrage }, i) => {
            const s = services.find((x) => x.id === id);
            const clip = chantierVideos.find((v) => v.src === video);
            if (!s || !clip) return null;
            const slug = pageSlugByService[id];
            return (
              <li key={id} className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-5rem)/5)]">
                <Link href={slug ? `/${slug}/` : "#contact"} className="group block rounded-3xl text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  <span className="block aspect-[3/4] overflow-hidden rounded-3xl bg-bg-soft">
                    <video
                      ref={(el) => {
                        refs.current[i] = el;
                        if (el) el.defaultPlaybackRate = clip.speed;
                      }}
                      onLoadedMetadata={(e) => {
                        e.currentTarget.playbackRate = clip.speed;
                      }}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${cadrage}`}
                      poster={asset(clip.poster)}
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-hidden
                    >
                      <source src={asset(clip.src)} type="video/mp4" />
                    </video>
                  </span>
                  <h3 className="mt-4 text-balance text-lg font-bold leading-tight text-ink sm:text-xl">{s.title}</h3>
                  <span className="mt-1 block text-base text-ink-soft">{s.price}</span>
                  <span className="mt-1.5 block text-base font-semibold text-accent underline-offset-4 group-hover:underline">
                    En savoir plus&nbsp;›
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-snug text-ink-soft">
          {PRIX_NOTE_PEINTURE} {PRIX_NOTE}
        </p>

        <div className="mt-16 text-center sm:mt-24">
          <p className="sous-titre text-balance font-bold text-ink">Un projet en tête ? Recevez votre devis gratuit.</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
            <BookingButton source="services_top" action="form" className="!py-4 !text-lg sm:!px-8">
              Demander un devis gratuit
            </BookingButton>
            <Link
              href="/estimation-devis/"
              onClick={() => trackEvent("estimator_promo_click")}
              className="inline-flex min-h-11 items-center px-2 text-lg font-semibold text-accent underline-offset-4 hover:underline"
            >
              Estimer mon budget en 2&nbsp;minutes&nbsp;›
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
