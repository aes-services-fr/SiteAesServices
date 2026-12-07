import { asset } from "../lib/asset";
import { BookingButton } from "./BookingButton";
import { PaletteIcon, SparkleIcon, RollerIcon } from "./icons";
import photos from "../../content/decoration.json";

// Section « Décoration d'intérieur » : projet complet avec une décoratrice.
// Les photos sont modifiables via le CMS (content/decoration.json).
const STEPS = [
  {
    icon: SparkleIcon,
    title: "Conseil déco",
    text: "On définit ensemble votre projet : l'ambiance, les couleurs et l'esprit de chaque pièce.",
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

type Photo = { src: string; alt: string };

export function Decoration() {
  const list = photos as Photo[];

  return (
    <section id="decoration" className="bg-bg-soft py-20">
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

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent">
                <s.icon className="text-2xl" />
              </span>
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>

        {list.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {list.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.src}
                src={asset(p.src)}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            ))}
          </div>
        )}

        <div className="mt-10">
          <BookingButton source="decoration" action="form" variant="primary" withArrow>
            Parler de mon projet déco
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
