import { asset } from "../lib/asset";

// Fournisseurs partenaires : pastilles avec logo (ou nom de marque en attendant le fichier logo).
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
    <section className="border-y border-accent/10 bg-white py-11 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
          Mes fournisseurs <span className="text-accent">partenaires</span>
        </h2>
        <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
        <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">
          Des peintures professionnelles de fabricants français, choisies pour leur tenue dans le temps.
        </p>
        <ul className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {partenaires.map((p) => (
            <li
              key={p.nom}
              className="flex flex-col rounded-[2rem] bg-gradient-to-br from-sage-soft to-white p-5 sm:p-7 shadow-lg shadow-accent/10 ring-1 ring-accent/15"
            >
              <div className="flex flex-wrap items-center gap-4">
                <span className={`flex h-20 min-w-[11rem] sm:h-28 sm:min-w-[14rem] items-center justify-center rounded-3xl px-8 shadow-xl shadow-accent/25 ring-4 ring-cta ${p.sombre ? "bg-[#2b2d2a]" : "bg-white"}`}>
                  {p.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(p.logo)} alt={p.nom} className="max-h-14 w-auto max-w-[11.5rem]" />
                  ) : (
                    <span className="font-serif text-3xl font-bold uppercase tracking-wide text-accent">{p.nom}</span>
                  )}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-[#2f4d29] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-accent/30 ring-2 ring-cta">
                  <span aria-hidden className="text-base text-cta">★</span>
                  {p.repere}
                </span>
              </div>
              <p className="mt-5 hidden text-base leading-7 text-ink/85 sm:block">{p.texte}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.points.map((t) => (
                  <li key={t} className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-accent ring-1 ring-accent/20">
                    ✓ {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
