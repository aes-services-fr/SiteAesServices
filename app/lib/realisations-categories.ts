import { gallery, galleryCategories } from "./site";

export type Cat = { name: string; id: string; count: number; cover: string; items: typeof gallery };

const slug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Catégories non vides, les plus fournies d'abord ; photos les plus récentes en premier.
export const categories: Cat[] = galleryCategories
  .map((c) => {
    const items = gallery.filter((g) => g.category === c).reverse();
    return { name: c, id: `piece-${slug(c)}`, count: items.length, cover: items[0]?.src, items };
  })
  .filter((c) => c.count > 0)
  .sort((a, b) => b.count - a.count);
