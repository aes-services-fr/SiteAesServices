"use client";

import type { SVGProps, ReactNode } from "react";
import Link from "next/link";
import { services } from "../lib/site";
import { pageSlugByService } from "../lib/pages-locales";
import { BookingButton } from "./BookingButton";
import {
  RollerIcon,
  TrowelIcon,
  PanelIcon,
  PaletteIcon,
  HouseIcon,
  FloorIcon,
} from "./icons";

// One icon per service (keyed by service id).
const SERVICE_ICONS: Record<string, (p: SVGProps<SVGSVGElement>) => ReactNode> = {
  "mise-en-peinture": RollerIcon,
  "ratissage-poncage": TrowelIcon,
  "bandes-placo": PanelIcon,
  "decoration-couleur": PaletteIcon,
  "peinture-exterieure": HouseIcon,
  "pose-de-sol": FloorIcon,
};

// Services grid. Descriptions are always visible (no tap needed) and each
// card links straight to the quote form with the service pre-filled.
// `aside` : encart affiché à droite des prestations sur grand écran (articles du blog),
// sous les prestations sur mobile et tablette.
export function Services({ aside }: { aside?: ReactNode }) {
  const prefill = (title: string) => {
    const ta = document.querySelector<HTMLTextAreaElement>(
      '#contact textarea[name="message"]',
    );
    if (ta && !ta.value.trim()) {
      ta.value = `Bonjour, je souhaite un devis pour : ${title}.\n`;
    }
  };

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
        <p className="mt-3 text-ink-soft">
          Chaque chantier commence par un devis gratuit et détaillé. Voici les
          prestations les plus demandées.
        </p>
      </div>

      <div
        className={
          aside ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start" : undefined
        }
      >
      <div
        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${aside ? "" : "lg:grid-cols-3"}`}
      >
        {services.map((s) => {
          const Icon = SERVICE_ICONS[s.id] ?? RollerIcon;
          return (
            <article
              key={s.id}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-sage-soft to-accent-soft/70 p-6 shadow-sm ring-1 ring-accent/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-accent/30 sm:p-7"
            >
              {/* grand cercle décoratif en arrière-plan */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/45 transition-transform duration-500 group-hover:scale-125"
              />

              <span className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-md">
                <Icon className="text-2xl" />
              </span>

              <h3 className="relative font-serif text-xl font-bold text-ink">
                {s.title}
              </h3>

              <p className="relative mt-1.5 text-sm text-ink-soft">{s.description}</p>
              {pageSlugByService[s.id] && (
                <Link
                  href={`/${pageSlugByService[s.id]}/`}
                  className="relative mt-3 self-start text-sm font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-accent"
                >
                  En savoir plus sur cette prestation
                </Link>
              )}

              <div className="relative mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                <span className="rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-ink">
                  {s.price}
                </span>
                <a
                  href="#contact"
                  onClick={() => prefill(s.title)}
                  className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
                >
                  Devis gratuit
                </a>
              </div>
            </article>
          );
        })}
      </div>
      {aside}
      </div>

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
