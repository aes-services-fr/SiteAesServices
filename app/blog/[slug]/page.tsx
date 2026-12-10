import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, services } from "../../lib/site";
import { pageSlugByService } from "../../lib/pages-locales";
import { asset } from "../../lib/asset";
import { abs } from "../../lib/seo";
import { formatDate, getCategory, getPost, getPosts } from "../../lib/blog";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { Contact } from "../../components/Contact";
import { BookingButton } from "../../components/BookingButton";
import { WhatsAppButton } from "../../components/WhatsAppButton";
import { MobileStickyCta } from "../../components/MobileStickyCta";
import { GoogleRating } from "../../components/GoogleRating";
import { Markdown } from "../../components/blog/Markdown";
import { PostCard } from "../../components/blog/PostCard";
import { CheckIcon } from "../../components/icons";

// Pages statiques : seuls les articles existants sont générés.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      url: `/blog/${post.slug}/`,
      title: `${post.title} — ${site.name}`,
      description: post.description,
      publishedTime: post.date,
      authors: [site.artisanName],
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const cat = getCategory(post.category);
  const service = cat ? services.find((s) => s.id === cat.serviceId) : undefined;
  const servicePage = cat ? pageSlugByService[cat.serviceId] : undefined;
  const related = getPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "fr-FR",
      mainEntityOfPage: abs(`/blog/${post.slug}/`),
      image: abs(post.image),
      author: { "@type": "Person", name: site.artisanName },
      publisher: {
        "@type": "Organization",
        name: site.name,
        logo: { "@type": "ImageObject", url: abs("/images/logo.png") },
      },
      about: service?.title,
      contentLocation: post.city ? { "@type": "City", name: post.city } : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: abs("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: abs("/blog/") },
        { "@type": "ListItem", position: 3, name: post.title, item: abs(`/blog/${post.slug}/`) },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((j, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }}
        />
      ))}
      <Header home={false} />
      <main>
        <section className="bg-ink text-bg">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <nav aria-label="Fil d'Ariane" className="text-sm text-bg/70">
              <Link href="/" className="hover:text-bg">
                Accueil
              </Link>{" "}
              <span aria-hidden>/</span>{" "}
              <Link href="/blog/" className="hover:text-bg">
                Blog
              </Link>
              {cat && (
                <>
                  {" "}
                  <span aria-hidden>/</span>{" "}
                  <Link href={`/blog/categorie/${cat.id}/`} className="hover:text-bg">
                    {cat.label}
                  </Link>
                </>
              )}
            </nav>
            <h1 className="mt-4 max-w-4xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-bg/85">
              <span>{formatDate(post.date)}</span>
              <span>{post.readingMinutes} min de lecture</span>
              <span>Par {site.artisanName}, peintre en bâtiment</span>
              <GoogleRating variant="dark" />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(post.image)}
              alt={post.imageAlt}
              className="aspect-[16/10] w-full rounded-2xl border border-line object-cover"
            />
            <div className="mx-auto max-w-[44rem]">
              <p className="mt-8 border-l-4 border-sage pl-4 text-lg leading-relaxed text-ink">
                {post.description}
              </p>
              <Markdown source={post.body} />
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              {service && (
                <>
                  <p className="text-sm text-ink-soft">{service.title}</p>
                  <p className="mt-1 font-serif text-3xl font-bold text-ink">{service.price}</p>
                </>
              )}
              <p className="mt-3 text-sm text-ink-soft">
                Le prix exact dépend de la surface et de l&apos;état des supports. Il figure ligne
                par ligne sur votre devis, gratuit et sans engagement.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                <li className="flex items-center gap-2">
                  <CheckIcon className="text-accent" /> Déplacement et devis gratuits
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="text-accent" /> Réponse sous 24 h
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="text-accent" /> Assuré RC Pro
                </li>
              </ul>
              <div className="mt-5 flex flex-col gap-2">
                <BookingButton source={`blog_${post.slug}`} action="form" variant="primary" withArrow className="w-full">
                  Demander un devis gratuit
                </BookingButton>
                <BookingButton
                  source={`blog_${post.slug}`}
                  action="phone"
                  variant="ghost"
                  withIcon
                  className="w-full"
                >
                  Appeler le {site.phoneDisplay}
                </BookingButton>
              </div>
            </div>
            {servicePage && (
              <Link
                href={`/${servicePage}/`}
                className="block rounded-2xl border border-line bg-bg-soft p-5 text-sm font-semibold text-accent hover:border-accent"
              >
                Voir la prestation « {service?.title} » →
              </Link>
            )}
          </aside>
        </section>

        {related.length > 0 && (
          <section className="bg-bg-soft py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
                À lire aussi
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
