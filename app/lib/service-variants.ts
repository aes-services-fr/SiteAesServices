import { gallery } from "./site";

type Photo = (typeof gallery)[number];

export type Variant = {
  icon: string;
  title: string;
  text: string;
  match: { categories?: string[]; alt?: RegExp; src?: RegExp };
};

// Variantes affichées sur chaque page prestation (pastilles cliquables avec photos).
export const variantsByService: Record<string, Variant[]> = {
  "mise-en-peinture": [
    { icon: "🛋️", title: "Murs", text: "Sous-couche puis deux couches de finition, avec protection du sol et du mobilier.", match: { categories: ["Salon", "Bureau", "Locaux d'entreprise"] } },
    { icon: "☁️", title: "Plafonds", text: "Plafonds repeints au rouleau, pour une pièce claire et uniforme.", match: { alt: /plafond/i } },
    { icon: "🚪", title: "Portes et boiseries", text: "Ponçage puis mise en peinture des portes, plinthes et encadrements.", match: { categories: ["Porte"], alt: /plinthe|boiserie|porte/i } },
    { icon: "🛏️", title: "Chambres", text: "Chambres repeintes dans la teinte de votre choix, du blanc franc aux couleurs soutenues.", match: { categories: ["Chambre"] } },
    { icon: "🪜", title: "Cages d'escalier", text: "Murs et plafonds de montée d'escalier, y compris en hauteur.", match: { categories: ["Cage d'escalier"] } },
    { icon: "🍳", title: "Cuisines", text: "Peinture de cuisine ouverte ou fermée, sol et plan de travail protégés.", match: { categories: ["Cuisine"] } },
    { icon: "🏢", title: "Locaux et garages", text: "Bureaux, locaux d'entreprise et garages repeints proprement.", match: { categories: ["Locaux d'entreprise", "Garage", "Bureau"] } },
  ],
  "ratissage-poncage": [
    { icon: "📜", title: "Après papier peint", text: "Dépose du papier peint, puis ratissage pour retrouver un mur lisse.", match: { alt: /dépose|papier peint/i } },
    { icon: "🧱", title: "Murs abîmés", text: "Fissures, anciens enduits irréguliers : un mur plan avant la peinture.", match: { alt: /ratiss|enduit|fissur/i } },
    { icon: "☁️", title: "Plafonds", text: "Plafonds ratissés et poncés, rendu uniforme sous la peinture.", match: { alt: /plafond/i } },
    { icon: "🍳", title: "Cuisines", text: "Préparation d'une cuisine avant la pose du mobilier.", match: { categories: ["Cuisine"] } },
  ],
  "bandes-placo": [
    { icon: "🧱", title: "Murs en placo", text: "Traitement des joints entre plaques de plâtre, pour des murs prêts à peindre.", match: { alt: /bande|placo|plâtre/i } },
    { icon: "☁️", title: "Plafonds", text: "Joints de plafond bandés puis poncés.", match: { alt: /plafond/i } },
    { icon: "🛠️", title: "Reprises", text: "Reprise de bandes autour d'une fenêtre de toit ou d'un angle.", match: { alt: /reprise|velux/i } },
    { icon: "🏘️", title: "Étages entiers", text: "Bandes et ponçage sur tout un étage, en neuf ou en rénovation.", match: { alt: /étage|maison complète/i } },
  ],
  "decoration-couleur": [
    { icon: "🎨", title: "Mur d'accent", text: "Un mur de couleur pour donner du caractère à une pièce.", match: { alt: /accent|terracotta|vert olive|taupe/i } },
    { icon: "🌈", title: "Plafond coloré", text: "Un plafond peint pour un effet cocon.", match: { alt: /plafond/i } },
    { icon: "🚪", title: "Portes colorées", text: "Une porte peinte pour prolonger le motif de la pièce.", match: { alt: /porte/i } },
    { icon: "🪜", title: "Escalier", text: "Couleurs sur cage d'escalier et paliers.", match: { categories: ["Cage d'escalier"] } },
  ],
  "pose-de-sol": [
    { icon: "🪵", title: "Parquet stratifié", text: "Pose de parquet stratifié, pose seule.", match: { alt: /parquet/i } },
    { icon: "🧩", title: "Lames PVC clipsables", text: "Lames PVC clipsables, pose seule.", match: { src: /escalier-chene-terracotta-vert|chambre-porte-verte-parquet|2306BCA4/ } },
    { icon: "🛏️", title: "Chambres", text: "Pose de sol dans les chambres.", match: { src: /IMG_7587|chambre-mur-vert-sauge-pose-sol/ } },
  ],
  "peinture-exterieure": [
    { icon: "🏡", title: "Façades", text: "Nettoyage, anti-mousse puis peinture extérieure durable.", match: { alt: /façade/i } },
    { icon: "🪟", title: "Volets", text: "Volets en bois poncés et repeints, finition soignée.", match: { alt: /volet/i } },
    { icon: "🚧", title: "Rambardes et clôtures", text: "Rambardes, clôtures et ferronneries repeintes.", match: { alt: /rambarde|clôture|hublot/i } },
  ],
};

export function variantPhotos(v: Variant, limit = 4): Photo[] {
  return [...gallery]
    .reverse()
    .filter((g) => (v.match.categories?.includes(g.category) ?? false) || (v.match.alt?.test(g.alt) ?? false) || (v.match.src?.test(g.src) ?? false))
    .slice(0, limit);
}
