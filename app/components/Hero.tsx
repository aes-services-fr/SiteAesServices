"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { site } from "../lib/site";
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
    <section id="top" className="relative isolate overflow-hidden bg-[#a8503a] text-bg">
      {/* Signature photo */}
      {/* Escalier : plein écran sur mobile/tablette, panneau de droite sur grand écran */}
      <div className="absolute inset-x-0 top-0 -z-20 md:bottom-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-mur-terracotta.jpg")}
          alt="Peintre AES SERVICES de dos devant un mur terracotta portant le logo AES SERVICES"
          className="block h-auto w-full [mask-image:linear-gradient(180deg,#000_82%,transparent)] md:h-full md:object-cover md:object-top md:[mask-image:none]"
          fetchPriority="high"
        />
      </div>
      {/* Portrait de Sébastien (retiré de la bannière à sa demande, 16/12/2026).
          Pour le remettre : panneau de gauche, grand écran uniquement :
          <div className="absolute inset-y-0 left-0 -z-[15] hidden w-[40%] xl:block"><img src="/images/hero-portrait-flou.jpg"
          className="h-full w-full object-cover object-[50%_18%] [mask-image:linear-gradient(270deg,transparent,#000_45%)]" /></div>
          (+ photo d'escalier en xl:w-[48%] avec mask-image 90deg, voile central, texte aligné à gauche avec xl:pl-[29%] xl:pr-[27%]). */}
      {/* Scrim: mobile/tablette = lisibilité du texte sur la photo ; grand écran = voile au centre sous le texte */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-ink/50 md:block"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 md:hidden"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, transparent 34%, color-mix(in srgb, var(--color-ink) 62%, transparent) 58%, color-mix(in srgb, var(--color-ink) 82%, transparent) 100%)",
        }}
      />

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={reduce ? false : "show"}
        className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-4 pb-16 pt-[calc(38vw+1rem)] md:pb-32 md:pt-32 lg:pb-40 lg:pt-40 text-center [text-shadow:0_1px_14px_rgba(0,0,0,0.5)] sm:px-6"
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
          className="font-serif text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl"
        >
          Votre expert peinture
          <br />
          à {site.city}
          <span className="text-accent-soft"> et {site.radiusKm} km autour</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-2xl text-lg text-bg/90">
          Peinture intérieure et ratissage, pose de bandes à placo, pose de sol et projet
          déco complet. Un travail propre, des délais tenus et un devis gratuit sans
          engagement.
        </motion.p>

        <motion.ul variants={item} className="flex flex-wrap justify-center gap-x-6 gap-y-2">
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

        {/* Pastille discrète : portrait + prénom, mène à « À propos » */}
        <motion.a
          variants={item}
          href="#a-propos"
          aria-label={`Découvrir ${site.artisanName || "votre peintre"}, à propos`}
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-xs font-medium text-bg/90 ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/portrait.jpg")}
            alt=""
            className="h-7 w-7 rounded-full object-cover object-[50%_25%] ring-1 ring-white/60"
          />
          Sébastien, votre peintre
        </motion.a>
      </motion.div>
    </section>
  );
}
