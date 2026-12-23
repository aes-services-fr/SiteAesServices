import { site } from "../lib/site";
import { BookingButton } from "./BookingButton";
import { Photo } from "./Photo";
import { GoogleRating } from "./GoogleRating";
import { CheckIcon } from "./icons";

// Bannière d'accueil. Le texte est lisible dès le premier affichage, sans attendre le
// JavaScript : l'entrée animée (.animate-rise, en CSS) ne fait que le déplacer.
export function Hero() {
  const valueProps = [
    "Un seul interlocuteur",
    "Devis gratuit",
    "Assuré RC Pro",
  ];

  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#66794d] text-bg">
      {/* Bannière panoramique : photo entière (logo sur le mur + peintre de dos), centrée,
          qui se fond en bas dans la couleur du mur ; le texte est placé dessous. */}
      <div className="relative md:absolute md:inset-0">
        <Photo
          src="/images/hero-bandeau-vert.jpg"
          sizes="(min-width: 1024px) 135vw, 100vw"
          alt="Peintre AES SERVICES de dos avec son rouleau devant un mur vert"
          className="mx-auto block h-auto w-full md:h-full md:object-cover md:object-center lg:mx-0 lg:w-[135%] lg:max-w-none lg:object-left-top"
          fetchPriority="high"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 md:hidden"
          style={{ background: "linear-gradient(180deg, transparent, #66794d)" }}
        />
      </div>

      <div aria-hidden className="absolute inset-0 hidden bg-[#1f3a1b]/45 md:block lg:bg-transparent lg:bg-gradient-to-r lg:from-[#1f3a1b]/85 lg:via-[#1f3a1b]/55 lg:to-transparent" />

      <div
        className="mx-auto flex max-w-4xl flex-col items-center lg:max-w-6xl lg:items-start lg:text-left gap-5 px-4 pb-12 pt-4 md:relative md:gap-4 md:pb-20 md:pt-14 lg:pb-24 lg:pt-16 text-center [text-shadow:0_1px_14px_rgba(0,0,0,0.5)] sm:px-6"
      >
        {site.google.hasReviews && (
          <div
            className="animate-rise rounded-full bg-white/10 px-4 py-1.5 ring-1 ring-white/15"
          >
            <GoogleRating variant="dark" />
          </div>
        )}

        <h1
          className="animate-rise font-serif text-4xl font-bold leading-[1.05] sm:text-5xl lg:max-w-[11.5em] lg:text-[3.4rem]"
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
        </h1>

        <p className="animate-rise max-w-2xl text-lg lg:max-w-xl text-bg/90">
          Peinture intérieure et ratissage, pose de bandes à placo, pose de sol et projet
          déco complet. Un travail propre, des délais tenus et un devis gratuit sans
          engagement.
        </p>

        <ul className="animate-rise flex flex-wrap justify-center gap-x-6 lg:justify-start gap-y-2">
          {valueProps.map((vp) => (
            <li key={vp} className="flex items-center gap-2 text-sm text-bg/90">
              <CheckIcon className="text-base text-accent-soft" />
              {vp}
            </li>
          ))}
        </ul>

        <div className="animate-rise flex flex-col gap-3 sm:flex-row">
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
        </div>

        {/* Pastille discrète : portrait + prénom, mène à « À propos » */}
        <a
          href="#a-propos"
          aria-label={`Découvrir ${site.artisanName || "votre peintre"}, à propos`}
          className="animate-rise mt-1 inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-xs font-medium text-bg/90 ring-2 ring-cta backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          <Photo
            src="/images/portrait.jpg"
            sizes="28px"
            ratio={1}
            alt=""
            className="h-7 w-7 rounded-full object-cover object-[50%_25%] ring-2 ring-cta"
          />
          Sébastien, votre peintre
        </a>
      </div>
    </section>
  );
}
