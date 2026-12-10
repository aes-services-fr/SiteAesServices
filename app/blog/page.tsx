import type { Metadata } from "next";
import { site } from "../lib/site";
import { getPosts } from "../lib/blog";
import { BlogList } from "../components/blog/BlogList";

const description = `Conseils de peintre en bâtiment à ${site.city} et dans le Cher : mise en peinture, ratissage, bandes à placo, pose de sol, façades. Prix, étapes et astuces par prestation.`;

export const metadata: Metadata = {
  title: "Le blog conseils de peintre : peinture, ratissage et rénovation à Bourges",
  description,
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/blog/",
    title: `Le blog conseils de peintre — ${site.name}`,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function BlogIndexPage() {
  return (
    <BlogList
      posts={getPosts()}
      h1="Le blog conseils de peintre"
      intro={`Conseils, prix et exemples de chantiers par ${site.trade.toLowerCase()} à ${site.city} et dans le Cher. Choisissez une prestation pour ne voir que les articles qui vous concernent.`}
    />
  );
}
