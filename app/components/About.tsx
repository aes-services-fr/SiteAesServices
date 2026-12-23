import { site, has } from "../lib/site";
import { Photo } from "./Photo";
import { BookingButton } from "./BookingButton";
import { CheckIcon, StarIcon } from "./icons";

// Section « À propos » : portrait de face, texte centré, mise en avant sobre.
export function About() {
  const points = [
    "Travail propre et finitions soignées",
    "Conseils couleurs et matériaux adaptés",
    "Devis clair, délais respectés",
    `Intervention à ${site.city} et dans un rayon de ${site.radiusKm} km`,
  ];

  return (
    <section id="a-propos" className="overflow-hidden bg-bg py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Portrait de face */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <span
            aria-hidden
            className="absolute -inset-3 -z-10 translate-x-3 translate-y-3 rounded-[2rem] bg-gradient-to-br from-sage to-accent-soft"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-white">
            <Photo
              src="/images/portrait.jpg"
              sizes="(min-width: 1024px) 448px, (min-width: 420px) 384px, 92vw"
              ratio={4 / 5}
              alt={`${has(site.artisanName) ? site.artisanName + ", " : ""}travaux de peinture AES SERVICES à ${site.city}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          {site.google.hasReviews && (
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 shadow-lg ring-1 ring-accent/20">
              <span className="flex text-[#f5a623]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="text-base" />
                ))}
              </span>
              <span className="text-sm font-bold text-ink">
                {site.google.rating}/5 · {site.google.reviewCount} avis Google
              </span>
            </div>
          )}
        </div>

        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            {has(site.artisanName) ? site.artisanName : site.name}, votre peintre à {site.city}
          </h2>
          <span aria-hidden className="mx-auto mt-5 block h-1 w-16 rounded-full bg-cta" />
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {site.name} accompagne particuliers et professionnels du secteur de{" "}
            {site.city} pour tous leurs travaux de peinture et de décoration.
            Autodidacte et passionné, fort de plus de {site.experienceYears} ans
            d&apos;expérience, je mets un point d&apos;honneur à livrer un travail net,
            durable et conforme à vos attentes : préparation soignée, finitions
            propres et délais tenus.
          </p>

          <ul className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 rounded-xl bg-sage-soft/60 px-4 py-3 text-sm font-medium text-ink"
              >
                <CheckIcon className="mt-0.5 shrink-0 text-base text-accent" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <BookingButton source="about" action="form" variant="primary" withArrow>
              Demander un devis gratuit
            </BookingButton>
          </div>
        </div>
      </div>
    </section>
  );
}
