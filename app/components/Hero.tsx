"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { site } from "../lib/site";
import { pageSlugByService } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { BookingButton } from "./BookingButton";
import { GoogleRating } from "./GoogleRating";
import { CheckIcon } from "./icons";

// Full-screen hero: signature photo (Ken Burns) behind a charcoal scrim, with
// a staggered entrance for the content.
export function Hero() {
  const reduce = useReducedMotion();
  const valueProps = [
    "Devis gratuit",
    "Assuré RC Pro",
    "Artisan local de confiance",
  ];

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-bg">
      {/* Signature photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/hero-couloir.jpg")}
        alt="Couloir repeint par AES SERVICES à Bourges : soubassement bleu foncé, murs clairs, finitions soignées"
        className="absolute inset-0 -z-20 h-full w-full object-cover animate-kenburns"
        fetchPriority="high"
      />
      {/* Scrim + sage glow */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--color-ink) 86%, transparent) 0%, color-mix(in srgb, var(--color-ink) 62%, transparent) 45%, color-mix(in srgb, var(--color-ink) 18%, transparent) 100%), linear-gradient(180deg, transparent 65%, color-mix(in srgb, var(--color-ink) 80%, transparent) 100%)",
        }}
      />

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={reduce ? false : "show"}
        className="mx-auto flex max-w-6xl flex-col items-start gap-7 px-4 py-24 [text-shadow:0_1px_14px_rgba(0,0,0,0.5)] sm:px-6 sm:py-32 lg:py-40"
      >
        {site.google.hasReviews && (
          <motion.div
            variants={item}
            className="rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-white/15"
          >
            <GoogleRating variant="dark" />
          </motion.div>
        )}

        <motion.h1
          variants={item}
          className="max-w-3xl font-serif text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl"
        >
          Peintre en bâtiment à {site.city}
          <span className="text-accent-soft"> et dans le Cher</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-xl text-lg text-bg/80">
          Peinture intérieure et extérieure, boiseries et finitions
          décoratives. Un travail propre, des délais tenus et un devis gratuit
          sans engagement.
        </motion.p>

        <motion.ul variants={item} className="flex flex-wrap gap-x-6 gap-y-2">
          {valueProps.map((vp) => (
            <li key={vp} className="flex items-center gap-2 text-sm text-bg/90">
              <CheckIcon className="text-base text-accent-soft" />
              {vp}
            </li>
          ))}
        </motion.ul>

        <motion.div variants={item} className="flex flex-col gap-3 sm:flex-row">
          <BookingButton source="hero" action="form" variant="primary" withArrow>
            Demander un devis gratuit
          </BookingButton>
          <BookingButton
            source="hero"
            action="phone"
            variant="ghost"
            withIcon
            className="!text-bg !ring-white/30 hover:!bg-white/10"
          >
            Appeler le {site.phoneDisplay}
          </BookingButton>
        </motion.div>

        <motion.div variants={item} className="w-full max-w-3xl border-t border-white/15 pt-5">
          <p className="mb-2 text-sm text-bg/70">Nos prestations :</p>
          <ul className="flex flex-wrap gap-2">
            {[
              ["Ratissage & ponçage", "ratissage-poncage"],
              ["Mise en peinture", "mise-en-peinture"],
              ["Bandes à placo", "bandes-placo"],
              ["Décoration & couleurs", "decoration-couleur"],
              ["Boiseries", "boiseries-menuiseries"],
              ["Façades & volets", "peinture-exterieure"],
            ].map(([name, id]) => (
              <li key={id}>
                <Link
                  href={pageSlugByService[id] ? `/${pageSlugByService[id]}/` : "#prestations"}
                  className="inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/20 transition-colors hover:bg-white/20"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
