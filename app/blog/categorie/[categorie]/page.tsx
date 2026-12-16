import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "../../../lib/site";
import { blogCategories, getCategory, postsByCategory } from "../../../lib/blog";
import { BlogList } from "../../../components/blog/BlogList";

// Pages statiques : une par prestation.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogCategories.map((c) => ({ categorie: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorie: string }>;
}): Promise<Metadata> {
  const { categorie } = await params;
  const cat = getCategory(categorie);
  if (!cat) return {};
  const description = `Articles et conseils sur la prestation « ${cat.label} » par ${site.name}, travaux de peinture à ${site.city} et dans le Cher.`;
  return {
    title: `${cat.label} : conseils et exemples à ${site.city}`,
    description,
    alternates: { canonical: `/blog/categorie/${cat.id}/` },
    // Une prestation sans article ne doit pas être indexée (page quasi vide).
    robots: postsByCategory(cat.id).length === 0 ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: `/blog/categorie/${cat.id}/`,
      title: `${cat.label} — Blog ${site.name}`,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ categorie: string }>;
}) {
  const { categorie } = await params;
  const cat = getCategory(categorie);
  if (!cat) notFound();

  return (
    <BlogList
      posts={postsByCategory(cat.id)}
      active={cat.id}
      h1={`${cat.label} :`}
      accent="nos articles"
      intro={`Conseils, prix et exemples de chantiers autour de la prestation « ${cat.label} », à ${site.city} et dans le Cher.`}
    />
  );
}
