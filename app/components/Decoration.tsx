import { Photo } from "./Photo";
import { Bande } from "./Bande";
import { Bloc } from "./Bloc";
import { Boutons } from "./Boutons";
import { Etapes } from "./Etapes";
import photos from "../../content/decoration.json";

// « Décoration d'intérieur » : projet complet avec une décoratrice.
// Les photos sont modifiables via le CMS (content/decoration.json).
const ETAPES = [
  { title: "Conseil déco", text: "Je définis avec vous votre projet : l'ambiance, les couleurs et l'esprit de chaque pièce." },
  { title: "Planche visuelle déco", text: "Une planche visuelle vous permet de voir l'ambiance prévue avant de lancer les travaux." },
  { title: "Chantier déco", text: "Les travaux de peinture et de mise en couleur sont réalisés en suivant le projet validé." },
];

export function Decoration() {
  const list = photos as { src: string; alt: string }[];
  return (
    <Bloc
      id="decoration"
      titre="Un projet déco complet,"
      accent="du conseil au chantier"
      sous="En plus de la peinture, je propose un accompagnement en décoration d'intérieur avec ma décoratrice : un seul interlocuteur, de l'idée jusqu'aux travaux."
    >
      <Etapes etapes={ETAPES} />
      {list.length > 0 && (
        <div className="mt-14 sm:mt-20">
          <Bande quoi="Photos de décoration">
            {list.map((p) => (
              <li key={p.src} className="w-[72%] shrink-0 snap-start sm:w-[36%] lg:w-[23.7%]">
                <Photo
                  src={p.src}
                  sizes="(min-width: 1152px) 273px, (min-width: 640px) 36vw, 72vw"
                  ratio={3 / 4}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-3xl object-cover"
                />
              </li>
            ))}
          </Bande>
        </div>
      )}
      <Boutons source="decoration" className="mt-12" />
    </Bloc>
  );
}
