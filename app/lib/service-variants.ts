import { gallery } from "./site";

type Photo = (typeof gallery)[number];

export type Variant = {
  icon: string;
  title: string;
  text: string;
  match: { categories?: string[]; alt?: RegExp; src?: RegExp };
};

// Chaque pastille a ses propres photos, choisies à la main (par nom de fichier) :
// aucune photo n'est répétée d'une pastille à l'autre sur une même page.
const pick = (...names: string[]) => new RegExp(`(^|/)(${names.join("|")})`);

// Variantes affichées sur chaque page prestation (pastilles cliquables avec photos).
export const variantsByService: Record<string, Variant[]> = {
  "mise-en-peinture": [
    { icon: "🛋️", title: "Murs", text: "Sous-couche puis deux couches de finition, avec protection du sol et du mobilier.", match: { src: pick("r14", "r27", "r40", "r33", "r13", "r48") } },
    { icon: "☁️", title: "Plafonds", text: "Plafonds repeints au rouleau, pour une pièce claire et uniforme.", match: { src: pick("r52", "escalier-mur-terracotta", "IMG_7775", "vierzon-entree-plafond") } },
    { icon: "🚪", title: "Portes et boiseries", text: "Ponçage puis mise en peinture des portes, plinthes et encadrements.", match: { src: pick("F3BD1D2C", "couloir-mur-bleu-portes", "vierzon-couloir-poutre-portes", "vierzon-couloir-mur-terracotta-por", "vierzon-couloir-placard-portes") } },
    { icon: "🛏️", title: "Chambres", text: "Chambres repeintes dans la teinte de votre choix, du blanc franc aux couleurs soutenues.", match: { src: pick("r36", "r37", "chambre-murs-greige", "chambre-mur-vert-sauge-fenetre", "combles-mur-vert-poutres", "chambre-bleue-arche-mur") } },
    { icon: "🪜", title: "Cages d'escalier", text: "Murs et plafonds de montée d'escalier, y compris en hauteur.", match: { src: pick("IMG_1550", "escalier-terracotta-rampe", "escalier-terracotta-montee", "combles-velux-vert-fonce") } },
    { icon: "🍳", title: "Cuisines", text: "Peinture de cuisine ouverte ou fermée, sol et plan de travail protégés.", match: { src: pick("r42", "r44", "r45", "52438BFC") } },
    { icon: "🏢", title: "Locaux et garages", text: "Bureaux, locaux d'entreprise et garages repeints proprement.", match: { src: pick("r49", "r50", "r54", "783B93C5") } },
  ],
  "ratissage-poncage": [
    { icon: "🏠", title: "Couloirs et pièces de vie", text: "Couloirs et séjours ratissés puis repeints, pour des murs lisses et uniformes.", match: { src: pick("324F4D3B", "B01DD7C0", "18729B2F", "A2439E8A") } },
    { icon: "🧱", title: "Murs abîmés", text: "Fissures, anciens enduits irréguliers : un mur plan avant la peinture.", match: { src: pick("4402A227", "IMG_7587", "IMG_2068") } },
    { icon: "☁️", title: "Plafonds", text: "Plafonds ratissés et poncés, rendu uniforme sous la peinture.", match: { src: pick("IMG_7775", "vierzon-couloir-mur-plafond", "vierzon-entree-plafond") } },
    { icon: "🍳", title: "Cuisines", text: "Préparation d'une cuisine avant la pose du mobilier.", match: { src: pick("52438BFC", "r42", "r44", "r45") } },
  ],
  "bandes-placo": [
    { icon: "🧱", title: "Murs en placo", text: "Traitement des joints entre plaques de plâtre, pour des murs prêts à peindre.", match: { src: pick("IMG_2404", "2306BCA4") } },
    { icon: "☁️", title: "Plafonds", text: "Joints de plafond bandés puis poncés.", match: { src: pick("IMG_7775", "4402A227") } },
    { icon: "🛠️", title: "Reprises", text: "Reprise de bandes autour d'une fenêtre de toit ou d'un angle.", match: { src: pick("IMG_2285", "combles-velux-vert-fonce") } },
    { icon: "🏘️", title: "Étages entiers", text: "Bandes et ponçage sur tout un étage, en neuf ou en rénovation.", match: { src: pick("69D76BD7", "2FFE2C3A", "IMG_2068") } },
  ],
  "decoration-couleur": [
    { icon: "🎨", title: "Mur d'accent", text: "Un mur de couleur pour donner du caractère à une pièce.", match: { src: pick("r20", "r33", "r18", "r44", "chambre-mur-vert-sauge-fenetre", "combles-mur-vert-poutres") } },
    { icon: "🌈", title: "Plafond coloré", text: "Un plafond peint pour un effet cocon.", match: { src: pick("chambre-bleue-lit-arche", "chambre-bleue-armoire-porte", "vierzon-couloir-suspension", "vierzon-couloir-mur-plafond") } },
    { icon: "🚪", title: "Portes colorées", text: "Une porte peinte pour prolonger le motif de la pièce.", match: { src: pick("chambre-bleue-porte-arrondie", "escalier-porte-verte-placard", "escalier-porte-verte-moulures", "chambre-porte-verte-parquet") } },
    { icon: "🪜", title: "Escalier", text: "Couleurs sur cage d'escalier et paliers.", match: { src: pick("escalier-terracotta-montee", "escalier-mur-terracotta", "escalier-chene-terracotta", "IMG_1550") } },
  ],
  "pose-de-sol": [
    { icon: "🪵", title: "Parquet stratifié", text: "Pose de parquet stratifié, pose seule.", match: { src: pick("r46", "r54", "r51", "r50") } },
    { icon: "🧩", title: "Lames PVC clipsables", text: "Lames PVC clipsables, pose seule.", match: { src: /escalier-chene-terracotta-vert|chambre-porte-verte-parquet|2306BCA4/ } },
    { icon: "🛏️", title: "Chambres", text: "Pose de sol dans les chambres.", match: { src: /IMG_7587|chambre-mur-vert-sauge-pose-sol/ } },
  ],
  "peinture-exterieure": [
    { icon: "🏡", title: "Façades", text: "Nettoyage, anti-mousse puis peinture extérieure durable.", match: { src: pick("volets-trouy-13", "volets-trouy-14", "volets-trouy-12", "r22") } },
    { icon: "🪟", title: "Volets", text: "Volets en bois poncés et repeints, finition soignée.", match: { src: pick("volets-trouy-18", "volets-trouy-17", "volets-trouy-16", "volets-trouy-15") } },
    { icon: "🚧", title: "Rambardes et clôtures", text: "Rambardes, clôtures et ferronneries repeintes.", match: { src: pick("AFAE382C", "6EC6D516") } },
  ],
};

export function variantPhotos(v: Variant, limit = 4): Photo[] {
  return [...gallery]
    .reverse()
    .filter((g) => (v.match.categories?.includes(g.category) ?? false) || (v.match.alt?.test(g.alt) ?? false) || (v.match.src?.test(g.src) ?? false))
    .slice(0, limit);
}
