import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, services, PRIX_NOTE, PRIX_NOTE_PEINTURE } from "../../lib/site";
import { pageSlugByService } from "../../lib/pages-locales";
import { typo } from "../../lib/typo";
import { Photo } from "../../components/Photo";
import { abs } from "../../lib/seo";
import { formatDate, getCategory, getPost, getPosts } from "../../lib/blog";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { Contact } from "../../components/Contact";
import { BookingButton } from "../../components/BookingButton";
import { WhatsAppButton } from "../../components/WhatsAppButton";
import { MobileStickyCta } from "../../components/MobileStickyCta";
import { Markdown, extractHeadings } from "../../components/blog/Markdown";
import { PostCard } from "../../components/blog/PostCard";
import { PageHero } from "../../components/PageHero";
import { Bloc } from "../../components/Bloc";
import { Boutons } from "../../components/Boutons";

const lien = "inline-flex min-h-11 items-center text-base font-semibold text-accent underline-offset-4 hover:underline";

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
      authors: [site.nomDirigeant],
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
  const headings = extractHeadings(post.body);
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
      author: { "@type": "Person", name: site.nomDirigeant },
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
        <PageHero
          texte={post.title}
          sur={[cat?.label, post.city].filter(Boolean).join(", ")}
          note={`${formatDate(post.date)}, ${post.readingMinutes} min de lecture. Par ${site.nomDirigeant}, AES SERVICES.`}
        />
        <div className="overflow-hidden bg-[linear-gradient(var(--color-bg)_50%,#fff_50%)] px-3 sm:px-6">
          <Photo
            src={post.image}
            sizes="(min-width: 1152px) 1100px, 94vw"
            ratio={3 / 2}
            alt=""
            aria-hidden
            fetchPriority="high"
            className="photo-grandit mx-auto aspect-[4/3] w-full max-w-6xl rounded-3xl object-cover sm:aspect-[16/9] sm:rounded-[2rem]"
          />
        </div>

        <section className="bg-white px-5 py-14 sm:px-6 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-20">
            <article>
              <p className="text-2xl font-bold leading-snug text-ink sm:text-[1.75rem]">
                <span className="sr-only">En bref : </span>
                {typo(post.description)}
              </p>
              {headings.length > 2 && (
                <nav aria-label="Sommaire" className="mt-12">
                  <p className="text-lg font-bold text-ink">Dans cet article</p>
                  <ol className="mt-3 divide-y divide-line border-y border-line">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="block py-3.5 text-lg font-semibold leading-snug text-accent underline-offset-4 hover:underline">
                          {typo(h.text)}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <Markdown source={post.body} />
            </article>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              {service && (
                <>
                  <p className="text-lg font-semibold text-accent">{service.title}</p>
                  <p className="mt-1 text-3xl font-bold leading-tight text-ink">{service.price}</p>
                </>
              )}
              {service && service.price !== "Sur devis" && (
                <p className="mt-3 text-base leading-snug text-ink-soft">
                  {service.id === "mise-en-peinture" && `${PRIX_NOTE_PEINTURE} `}
                  {PRIX_NOTE}
                </p>
              )}
              <p className="mt-3 text-lg leading-snug text-ink-soft">
                Le prix exact dépend de la surface et de l&apos;état des supports. Il figure ligne
                par ligne sur votre devis, gratuit et sans engagement.
              </p>
              <ul className="mt-6 divide-y divide-line border-y border-line text-base font-semibold text-ink">
                <li className="py-3">Déplacement et devis gratuits</li>
                <li className="py-3">Réponse sous 24&nbsp;h</li>
                <li className="py-3">Assuré RC Pro</li>
              </ul>
              <div className="mt-6 hidden flex-col items-start gap-1 lg:flex">
                <BookingButton source={`blog_${post.slug}`} action="form" className="!py-4 !text-lg">
                  Demander un devis gratuit
                </BookingButton>
                <BookingButton source={`blog_${post.slug}`} action="phone" variant="link" className="-ml-2 !text-lg">
                  Appeler le {site.phoneDisplay}&nbsp;›
                </BookingButton>
              </div>
              <div className="mt-4 flex flex-col items-start">
                {servicePage && (
                  <Link href={`/${servicePage}/`} className={lien}>
                    Voir la prestation «&nbsp;{service?.title}&nbsp;»&nbsp;›
                  </Link>
                )}
                <Link href="/blog/" className={lien}>
                  Tous les articles du blog&nbsp;›
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <div className="fond-vert">
          <Bloc titre="Un projet" accent="comme celui-ci ?" sous="Déplacement et devis gratuits, sans engagement.">
            <Boutons source={`blog_fin_${post.slug}`} className="-mt-3 sm:-mt-7" />
          </Bloc>
        </div>

        {related.length > 0 && (
          <div className="bg-bg">
            <Bloc titre="À lire" accent="aussi">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {related.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </Bloc>
          </div>
        )}

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
