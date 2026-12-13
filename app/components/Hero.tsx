"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { site, services } from "../lib/site";
import { pageSlugByService } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { BookingButton } from "./BookingButton";
import { GoogleRating } from "./GoogleRating";
import { CheckIcon } from "./icons";
import { InstagramCard } from "./InstagramCard";
import { SocialCard } from "./SocialCards";

// Full-screen hero: signature photo (Ken Burns) behind a charcoal scrim, with
// a staggered entrance for the content.
export function Hero() {
  const reduce = useReducedMotion();
  const valueProps = [
    "Devis gratuit",
    "Assuré RC Pro",
    "Entreprise locale de confiance",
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
      {/* Escalier : plein écran sur mobile/tablette, panneau de droite sur grand écran */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full xl:w-[48%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-escalier.jpg")}
          alt="Cage d'escalier repeinte par AES SERVICES à Bourges : mur terracotta, porte vert olive, sol neuf"
          className="h-full w-full object-cover object-center xl:[mask-image:linear-gradient(90deg,transparent,#000_38%)]"
          fetchPriority="high"
        />
      </div>
      {/* Portrait de Sébastien : panneau de gauche, à gauche du texte (grand écran uniquement) */}
      <div className="absolute inset-y-0 left-0 -z-[15] hidden w-[40%] xl:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-portrait-flou.jpg")}
          alt="Sébastien, travaux de peinture AES SERVICES à Bourges"
          className="h-full w-full object-cover object-[50%_18%] [mask-image:linear-gradient(270deg,transparent,#000_45%)]"
          fetchPriority="high"
        />
      </div>
      {/* Scrim: mobile/tablette = lisibilité du texte sur la photo ; grand écran = voile au centre sous le texte */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 xl:hidden"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--color-ink) 42%, transparent) 0%, color-mix(in srgb, var(--color-ink) 58%, transparent) 55%, color-mix(in srgb, var(--color-ink) 88%, transparent) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden xl:block"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, transparent 22%, color-mix(in srgb, var(--color-ink) 62%, transparent) 40%, color-mix(in srgb, var(--color-ink) 62%, transparent) 62%, transparent 82%), linear-gradient(180deg, transparent 70%, color-mix(in srgb, var(--color-ink) 70%, transparent) 100%)",
        }}
      />

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={reduce ? false : "show"}
        className="mx-auto flex max-w-6xl flex-col items-start gap-7 px-4 py-24 [text-shadow:0_1px_14px_rgba(0,0,0,0.5)] sm:px-6 sm:py-32 xl:max-w-none xl:px-0 xl:pl-[29%] xl:pr-[27%] lg:py-40"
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
          className="max-w-3xl font-serif text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl xl:max-w-none"
        >
          Travaux de peinture à {site.city}
          <span className="text-accent-soft"> et dans le Cher</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-xl text-lg text-bg/80 xl:max-w-none">
          Peinture intérieure et ratissage, pose de bandes à placo, pose de sol et projet
          déco complet. Un travail propre, des délais tenus et un devis gratuit sans
          engagement.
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

        <motion.div variants={item} className="flex flex-wrap items-center gap-3 xl:hidden">
          <InstagramCard variant="pill" />
          <SocialCard network="tiktok" variant="pill" />
          <SocialCard network="linkedin" variant="pill" />
        </motion.div>

        <motion.div variants={item} className="w-full max-w-3xl border-t border-white/15 pt-5">
          <p className="mb-2 text-sm text-bg/70">Nos prestations :</p>
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={pageSlugByService[s.id] ? `/${pageSlugByService[s.id]}/` : "#prestations"}
                  className="inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/20 transition-colors hover:bg-white/20"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Cartes Instagram, TikTok, LinkedIn : à droite, sur la photo de l'escalier (grand écran) */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: 24 }}
        animate={reduce ? false : { opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
        className="absolute right-8 top-28 z-10 hidden w-[19rem] origin-top-right flex-col gap-3 2xl:right-14 xl:flex [@media(max-height:860px)]:scale-[0.85] [@media(max-height:760px)]:!scale-[0.64] [@media(max-height:760px)]:!top-24"
      >
        <InstagramCard variant="card" />
        <SocialCard network="tiktok" variant="card" />
        <SocialCard network="linkedin" variant="card" />
      </motion.div>
    </section>
  );
}
