import { Photo } from "./Photo";
import { BookingButton } from "./BookingButton";
import { PaletteIcon, SparkleIcon, RollerIcon } from "./icons";
import photos from "../../content/decoration.json";

// Section « Décoration d'intérieur » : projet complet avec une décoratrice.
// Les photos sont modifiables via le CMS (content/decoration.json).
const STEPS = [
  {
    icon: SparkleIcon,
    title: "Conseil déco",
    text: "Nous définissons ensemble votre projet : l'ambiance, les couleurs et l'esprit de chaque pièce.",
  },
  {
    icon: PaletteIcon,
    title: "Planche visuelle déco",
    text: "Une planche visuelle vous permet de voir l'ambiance prévue avant de lancer les travaux.",
  },
  {
    icon: RollerIcon,
    title: "Chantier déco",
    text: "Les travaux de peinture et de mise en couleur sont réalisés en suivant le projet validé.",
  },
];

type DecoPhoto = { src: string; alt: string };

export function Decoration() {
  const list = photos as DecoPhoto[];

  return (
    <section id="decoration" className="bg-bg-soft py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Décoration d&apos;intérieur
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
            Un projet déco complet, du conseil au chantier
          </h2>
          <p className="mt-3 text-ink-soft">
            En plus de la peinture, je propose un accompagnement en décoration
            d&apos;intérieur avec ma décoratrice : une seule équipe, de
            l&apos;idée jusqu&apos;aux travaux.
          </p>
        </div>

        <ol className="mt-8 grid gap-3 sm:mt-10 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm md:block md:p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent md:h-12 md:w-12">
                <s.icon className="text-2xl" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-ink md:mt-4 md:text-xl">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-1 text-sm text-ink-soft md:mt-2">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {list.length > 0 && (<>
          <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
            {list.map((p) => (
              <Photo
                key={p.src}
                src={p.src}
                sizes="(min-width: 1152px) 270px, (min-width: 640px) 46vw, 62vw"
                ratio={3 / 4}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-[62%] shrink-0 snap-center rounded-xl object-cover sm:w-full"
              />
            ))}
          </div>
          <p className="mt-1 text-center text-xs text-muted sm:hidden">
            Faites défiler pour voir toutes les photos →
          </p>
        </>)}

        <div className="mt-10">
          <BookingButton source="decoration" action="form" variant="primary" withArrow>
            Parler de mon projet déco
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
