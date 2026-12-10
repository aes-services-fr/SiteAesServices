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
              className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md sm:p-6"
            >
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/12 text-accent">
                <Icon className="text-xl" />
              </span>

              <h3 className="font-serif text-lg font-bold text-ink">
                {s.title}
              </h3>

              <p className="mt-1 text-sm text-ink-soft">{s.description}</p>
              {pageSlugByService[s.id] && (
                <Link
                  href={`/${pageSlugByService[s.id]}/`}
                  className="mt-2 self-start text-sm font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-accent"
                >
                  En savoir plus sur cette prestation
                </Link>
              )}

              <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <span className="text-sm font-semibold text-ink">{s.price}</span>
                <a
                  href="#contact"
                  onClick={() => prefill(s.title)}
                  className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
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
