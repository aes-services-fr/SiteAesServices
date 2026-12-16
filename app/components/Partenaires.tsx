// Fournisseurs partenaires : pastilles avec logo (ou nom de marque en attendant le fichier logo).
type Partenaire = {
  nom: string;
  logo?: string; // ex. "/images/partenaires/zolpan.png" : s'affiche à la place du nom stylisé
  repere: string;
  texte: string;
  points: string[];
};

const partenaires: Partenaire[] = [
  {
    nom: "Zolpan",
    repere: "Marque française · depuis 1959",
    texte:
      "Fabricant et distributeur français de peintures professionnelles, filiale du groupe Cromology. Une gamme complète pour l'intérieur comme pour les façades, reconnue pour sa qualité et son savoir-faire couleurs.",
    points: ["Peintures intérieures", "Façades", "Enduits et sous-couches", "Outillage"],
  },
  {
    nom: "Unikalo",
    repere: "Indépendant · depuis 1936",
    texte:
      "Entreprise familiale née en Gironde, spécialisée dans la peinture bâtiment et engagée pour des produits plus respectueux de l'environnement, avec un large choix de teintes et son réseau de magasins Nuances Unikalo.",
    points: ["Peintures bâtiment", "Gamme biosourcée Naé", "Grand choix de teintes", "Fabrication en France"],
  },
];

export function Partenaires() {
  return (
    <section className="border-y border-accent/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
          Nos fournisseurs <span className="text-accent">partenaires</span>
        </h2>
        <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
        <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">
          Des peintures professionnelles de fabricants français, choisies pour leur tenue dans le temps.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {partenaires.map((p) => (
            <li
              key={p.nom}
              className="flex flex-col rounded-[2rem] bg-gradient-to-br from-sage-soft to-white p-7 shadow-lg shadow-accent/10 ring-1 ring-accent/15"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-20 min-w-[9rem] items-center justify-center rounded-2xl bg-white px-5 shadow-md ring-2 ring-cta">
                  {p.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.logo} alt={p.nom} className="max-h-12 w-auto" />
                  ) : (
                    <span className="font-serif text-2xl font-bold uppercase tracking-wide text-accent">{p.nom}</span>
                  )}
                </span>
                <span className="rounded-full bg-cta px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-ink shadow-sm">
                  {p.repere}
                </span>
              </div>
              <p className="mt-5 text-base leading-7 text-ink/85">{p.texte}</p>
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
