import { asset } from "../lib/asset";
import { Bloc } from "./Bloc";

// Fournisseurs partenaires : grande vignette avec logo (ou nom de marque en attendant le fichier logo).
type Partenaire = {
  nom: string;
  logo?: string; // s'affiche à la place du nom stylisé
  sombre?: boolean; // logo clair : fond foncé derrière
  repere: string;
  texte: string;
  points: string[];
};

const partenaires: Partenaire[] = [
  {
    nom: "Zolpan",
    logo: "/images/partenaires/zolpan.svg",
    repere: "Marque française · depuis 1959",
    texte:
      "Fabricant et distributeur français de peintures professionnelles, filiale du groupe Cromology. Une gamme complète pour l'intérieur comme pour les façades, reconnue pour sa qualité et son savoir-faire couleurs.",
    points: ["Peintures intérieures", "Façades", "Enduits et sous-couches", "Outillage"],
  },
  {
    nom: "Unikalo",
    logo: "/images/partenaires/unikalo.png",
    sombre: true,
    repere: "Indépendant · depuis 1936",
    texte:
      "Entreprise familiale née en Gironde, spécialisée dans la peinture bâtiment et engagée pour des produits plus respectueux de l'environnement, avec un large choix de teintes et son réseau de magasins Nuances Unikalo.",
    points: ["Peintures bâtiment", "Gamme biosourcée Naé", "Grand choix de teintes", "Fabrication en France"],
  },
];

export function Partenaires() {
  return (
    <Bloc
      titre="Mes fournisseurs"
      accent="partenaires"
      sous="Des peintures professionnelles de fabricants français, choisies pour leur tenue dans le temps."
    >
      <ul className="grid gap-12 md:grid-cols-2 md:gap-6">
        {partenaires.map((p) => (
          <li key={p.nom}>
            <span className={`flex h-44 items-center justify-center rounded-3xl sm:h-56 ${p.sombre ? "bg-[#2b2d2a]" : "bg-white ring-1 ring-ink/[0.08]"}`}>
              {p.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(p.logo)} alt={p.nom} className="max-h-16 w-auto max-w-[13rem]" />
              ) : (
                <span className="text-3xl font-bold text-ink">{p.nom}</span>
              )}
            </span>
            <h3 className="mt-6 text-2xl font-bold text-ink">{p.nom}</h3>
            <p className="mt-1 text-base font-semibold text-accent">{p.repere}</p>
            <p className="mt-3 text-lg leading-snug text-ink-soft">{p.texte}</p>
            <p className="mt-3 text-base text-ink">{p.points.join(", ")}.</p>
          </li>
        ))}
      </ul>
    </Bloc>
  );
}
