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
    <section id="top" className="relative isolate overflow-hidden bg-[#66794d] text-bg">
      {/* Bannière panoramique : photo entière (logo sur le mur + peintre de dos), centrée,
          qui se fond en bas dans la couleur du mur ; le texte est placé dessous. */}
      <div className="relative md:absolute md:inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/hero-bandeau-vert.jpg")}
          alt="Peintre AES SERVICES de dos avec son rouleau devant un mur vert"
          className="mx-auto block h-auto w-full md:h-full md:object-cover md:object-center"
          fetchPriority="high"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 md:hidden"
          style={{ background: "linear-gradient(180deg, transparent, #66794d)" }}
        />
      </div>

      <div aria-hidden className="absolute inset-0 hidden bg-[#1f3a1b]/45 md:block" />

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={reduce ? false : "show"}
        className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 pb-12 pt-4 md:relative md:gap-4 md:pb-20 md:pt-14 lg:pb-24 lg:pt-16 text-center [text-shadow:0_1px_14px_rgba(0,0,0,0.5)] sm:px-6"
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
          Votre{" "}
          <span className="relative inline-block text-cta [text-shadow:0_2px_16px_rgba(0,0,0,0.35)]">
            expert
            <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-cta">
              <path d="M2 8 Q50 1 100 6 T198 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>{" "}
          peinture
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
