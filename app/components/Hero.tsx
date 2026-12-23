import { site } from "../lib/site";
import { BookingButton } from "./BookingButton";
import { Photo } from "./Photo";
import { GoogleRating } from "./GoogleRating";

// Haut de l'accueil : un grand titre, puis la photo du peintre au logo AES.
// Tout est lisible dès le premier affichage. La photo grandit légèrement au défilement
// (.photo-grandit, en CSS seul : rien à calculer pour le téléphone).
export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-bg pb-3 text-center sm:pb-6">
      <div className="animate-rise mx-auto flex max-w-6xl flex-col items-center px-5 pb-8 pt-9 sm:px-6 sm:pb-12 sm:pt-14">
        <h1 className="titre-accueil text-ink">
          Votre{" "}
          <span className="relative inline-block text-cta">
            expert
            <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-[0.06em] left-0 h-[0.16em] w-full">
              <path d="M2 8 Q50 1 100 6 T198 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>{" "}
          peinture
          <br />
          <span className="text-accent">
            à {site.city} et <span className="whitespace-nowrap">{site.radiusKm} km</span> autour
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-lg leading-snug text-ink-soft sm:text-[1.4rem]">
          Je prépare vos murs, je les peins et je laisse la pièce propre. Un seul interlocuteur, du
          début à la fin.
        </p>
        <div className="mt-7 flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-5">
          <BookingButton source="hero" action="form" className="w-full !py-4 !text-lg sm:w-auto sm:!px-8">
            Demander un devis gratuit
          </BookingButton>
          <BookingButton source="hero" action="phone" variant="link" className="!text-lg">
            Appeler le {site.phoneDisplay}&nbsp;›
          </BookingButton>
        </div>
        <GoogleRating className="mt-3 min-h-11 sm:mt-4" />
      </div>
      <div className="px-3 sm:px-6">
        <Photo
          src="/images/hero-bandeau-vert.jpg"
          sizes="(min-width: 1024px) 1500px, (min-width: 640px) 1200px, 1100px"
          alt="Peintre AES SERVICES de dos avec son rouleau devant un mur vert"
          className="photo-grandit mx-auto block h-[23rem] w-full max-w-[100rem] rounded-3xl object-cover object-[51.5%_50%] sm:h-[25rem] sm:rounded-[2rem] lg:h-[31rem]"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
