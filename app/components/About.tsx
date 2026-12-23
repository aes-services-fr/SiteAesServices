import { site, has } from "../lib/site";
import { Photo } from "./Photo";
import { BookingButton } from "./BookingButton";
import { ClockIcon, PaletteIcon, RollerIcon, ShieldIcon } from "./icons";

// Section « À propos » : un grand portrait, un texte court.
export function About() {
  const atouts = [
    { Icone: RollerIcon, texte: "Travail propre et finitions soignées" },
    { Icone: PaletteIcon, texte: "Conseils couleurs et matériaux adaptés" },
    { Icone: ClockIcon, texte: "Devis clair, délais respectés" },
    { Icone: ShieldIcon, texte: "Assuré RC Pro" },
  ];

  return (
    <section id="a-propos" className="bg-white px-5 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Photo
          src="/images/portrait.jpg"
          sizes="(min-width: 1152px) 536px, (min-width: 1024px) 46vw, 92vw"
          ratio={4 / 5}
          alt={`${has(site.nomDirigeant) ? site.nomDirigeant + ", " : ""}travaux de peinture AES SERVICES à ${site.city}`}
          className="mx-auto aspect-[4/5] w-full max-w-xl rounded-3xl object-cover sm:rounded-[2rem]"
          loading="lazy"
        />
        <div>
          <h2 className="titre-moyen text-ink">
            {has(site.nomDirigeant) ? site.nomDirigeant : site.name},{" "}
            <span className="block text-accent">votre peintre à {site.city}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
            J&apos;accompagne particuliers et professionnels du secteur de {site.city} pour tous leurs
            travaux de peinture et de décoration. Autodidacte et passionné, fort de plus de{" "}
            {site.experienceYears} ans d&apos;expérience, je mets un point d&apos;honneur à livrer un
            travail net, durable et conforme à vos attentes.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {atouts.map(({ Icone, texte }) => (
              <li key={texte} className="flex items-center gap-4 rounded-2xl bg-bg p-4 text-lg font-bold leading-snug text-ink">
                <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foret text-2xl text-cta">
                  <Icone />
                </span>
                {texte}
              </li>
            ))}
          </ul>
          <BookingButton source="about" action="form" className="mt-9 w-full !py-4 !text-lg sm:w-auto sm:!px-8">
            Demander un devis gratuit
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
