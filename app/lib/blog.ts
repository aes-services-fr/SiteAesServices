// ---------------------------------------------------------------------------
// Blog : lecture des articles rangés dans /content/blog (un fichier .md par
// article, avec un en-tête YAML). Ils se modifient depuis le CMS (voir
// .pages.yml) ou directement dans GitHub. À importer uniquement depuis des
// composants « serveur » (lecture de fichiers au moment de la construction).
// ---------------------------------------------------------------------------
import fs from "node:fs";
import path from "node:path";

export type BlogCategory = {
  id: string; // adresse : /blog/categorie/<id>/
  label: string; // libellé affiché dans le menu du blog
  serviceId: string; // lien avec la carte de la section « Prestations »
};

// Une catégorie par prestation du site.
export const blogCategories: BlogCategory[] = [
  { id: "mise-en-peinture", label: "Mise en peinture", serviceId: "mise-en-peinture" },
  { id: "ratissage-poncage", label: "Ratissage & ponçage", serviceId: "ratissage-poncage" },
  { id: "bandes-a-placo", label: "Bandes à placo", serviceId: "bandes-placo" },
  { id: "projet-deco-complet", label: "Projet déco complet", serviceId: "decoration-couleur" },
  { id: "pose-de-sol", label: "Pose de sol", serviceId: "pose-de-sol" },
  { id: "facade-et-volets", label: "Façade et volets", serviceId: "peinture-exterieure" },
];

export type BlogPost = {
  slug: string; // nom du fichier, sans .md
  title: string;
  description: string; // résumé : meta description + carte du blog
  date: string; // AAAA-MM-JJ
  category: string; // id d'une catégorie ci-dessus
  city: string; // commune visée par l'article (référencement local)
  image: string; // photo de couverture (chemin sous /public)
  imageAlt: string;
  body: string; // texte de l'article (Markdown)
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");

function unquote(v: string): string {
  const s = v.trim();
  if (
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2) ||
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2)
  ) {
    const inner = s.slice(1, -1);
    return s.startsWith('"') ? inner.replace(/\\"/g, '"') : inner.replace(/''/g, "'");
  }
  return s;
}

// Lecture minimale d'un en-tête YAML : lignes « clé: valeur » uniquement.
function parseFile(raw: string): { meta: Record<string, string>; body: string } {
  const text = raw.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: text };
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 1 || line.startsWith(" ") || line.startsWith("#")) continue;
    meta[line.slice(0, i).trim()] = unquote(line.slice(i + 1));
  }
  return { meta, body: m[2].trim() };
}

function loadPosts(): BlogPost[] {
  if (!fs.existsSync(DIR)) return [];
  const posts: BlogPost[] = [];
  for (const file of fs.readdirSync(DIR)) {
    if (!file.endsWith(".md")) continue;
    const { meta, body } = parseFile(fs.readFileSync(path.join(DIR, file), "utf8"));
    if (!meta.title) continue;
    const words = body.split(/\s+/).filter(Boolean).length;
    posts.push({
      slug: file.replace(/\.md$/, ""),
      title: meta.title,
      description: meta.description ?? "",
      date: (meta.date ?? "").slice(0, 10),
      category: meta.category ?? "",
      city: meta.city ?? "",
      image: meta.image ?? "",
      imageAlt: meta.imageAlt ?? meta.title,
      body,
      readingMinutes: Math.max(1, Math.round(words / 200)),
    });
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

let cache: BlogPost[] | null = null;

export function getPosts(): BlogPost[] {
  if (!cache) cache = loadPosts();
  return cache;
}

export function getPost(slug: string): BlogPost | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function getCategory(id: string): BlogCategory | undefined {
  return blogCategories.find((c) => c.id === id);
}

export function postsByCategory(id: string): BlogPost[] {
  return getPosts().filter((p) => p.category === id);
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
