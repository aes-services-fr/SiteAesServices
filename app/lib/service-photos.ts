import { gallery } from "./site";
import type { LocalPage } from "./pages-locales";

type Photo = (typeof gallery)[number];

// Photos réelles d'une page prestation : celles choisies à la main d'abord,
// puis des photos de la galerie qui correspondent à la prestation.
const rules: Record<string, { categories?: string[]; alt?: RegExp }> = {
  "mise-en-peinture": {
    categories: ["Salon", "Chambre", "Couloir", "Cuisine", "Entrée", "Bureau", "Locaux d'entreprise", "Garage", "Porte", "Cage d'escalier"],
  },
  "ratissage-poncage": { alt: /ratiss|ponç|enduit|dépose/i },
  "bandes-placo": { alt: /bande|placo|plâtre/i },
  "decoration-couleur": { alt: /décorative|terracotta|bleu|vert olive|taupe|rose|mise en couleur/i },
  "pose-de-sol": { alt: /parquet|lames|sol /i },
  "peinture-exterieure": { categories: ["Extérieur"] },
};

export function photosForPage(page: LocalPage, limit = 12): Photo[] {
  const picked = page.photos
    .map((k) => gallery.find((g) => g.src.includes(k)))
    .filter((g): g is Photo => Boolean(g));
  const seen = new Set(picked.map((p) => p.src));
  const rule = rules[page.serviceId];
  const extra = [...gallery].reverse().filter((g) => {
    if (seen.has(g.src) || !rule) return false;
    return (rule.categories?.includes(g.category) ?? false) || (rule.alt?.test(g.alt) ?? false);
  });
  return [...picked, ...extra].slice(0, limit);
}
