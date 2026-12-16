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
import { Markdown, extractHeadings } from "../../components/blog/Markdown";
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
        {/* En-tête : photo plein cadre sous un voile vert */}
        <section className="relative isolate overflow-hidden bg-[#2f4d29] text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(post.image)}
            alt=""
            aria-hidden
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1b3417] via-[#2f4d29]/80 to-[#2f4d29]/55" />
          <div className="mx-auto max-w-4xl px-4 pb-14 pt-14 text-center sm:px-6 sm:pb-20 sm:pt-20">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center justify-center gap-2 text-sm text-white/80">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <span aria-hidden>/</span>
              <Link href="/blog/" className="hover:text-white">Blog</Link>
              {cat && (
                <>
                  <span aria-hidden>/</span>
                  <Link href={`/blog/categorie/${cat.id}/`} className="hover:text-white">{cat.label}</Link>
                </>
              )}
            </nav>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
              {cat && <span className="rounded-full bg-cta px-4 py-1.5 text-ink shadow-md">{cat.label}</span>}
              {post.city && <span className="rounded-full bg-white/90 px-4 py-1.5 text-ink">📍 {post.city}</span>}
            </div>
            <h1 className="mt-5 font-serif text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
            <span aria-hidden className="mx-auto mt-5 block h-1 w-20 rounded-full bg-cta" />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="rounded-full bg-white/12 px-4 py-1.5 ring-1 ring-white/25 backdrop-blur-sm">🗓️ {formatDate(post.date)}</span>
              <span className="rounded-full bg-white/12 px-4 py-1.5 ring-1 ring-white/25 backdrop-blur-sm">⏱️ {post.readingMinutes} min de lecture</span>
              <span className="rounded-full bg-white/12 px-4 py-1.5 ring-1 ring-white/25 backdrop-blur-sm">✍️ {site.artisanName}, AES SERVICES</span>
            </div>
          </div>
        </section>

        <section className="bg-bg-soft py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <article className="rounded-[2rem] bg-white p-6 shadow-xl shadow-accent/10 ring-1 ring-accent/10 sm:p-10">
              <div className="mx-auto max-w-[44rem]">
                <div className="rounded-3xl bg-sage-soft p-6 ring-1 ring-accent/15">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-accent">En bref</p>
                  <p className="mt-2 text-lg font-medium leading-8 text-ink">{post.description}</p>
                </div>
                {headings.length > 2 && (
                  <nav aria-label="Sommaire" className="mt-8 rounded-3xl border-2 border-dashed border-accent/30 p-6">
                    <p className="font-serif text-xl font-bold text-ink">Dans cet article</p>
                    <ol className="mt-3 space-y-2">
                      {headings.map((h, i) => (
                        <li key={h.id} className="flex gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta text-sm font-bold text-ink">
                            {i + 1}
                          </span>
                          <a href={`#${h.id}`} className="pt-0.5 font-semibold text-accent underline-offset-4 hover:underline">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <Markdown source={post.body} />

                {/* Fin d'article */}
                <div className="mt-14 rounded-3xl bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] p-8 text-center text-white shadow-xl shadow-accent/25">
                  <p className="font-serif text-2xl font-bold sm:text-3xl">
                    Un projet <span className="text-cta">comme celui-ci ?</span>
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-white/85">
                    Déplacement et devis gratuits, sans engagement.
                  </p>
                  <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <BookingButton source={`blog_fin_${post.slug}`} action="form" variant="primary" withArrow>
                      Demander un devis gratuit
                    </BookingButton>
                    <BookingButton
                      source={`blog_fin_${post.slug}`}
                      action="phone"
                      variant="ghost"
                      withIcon
                      className="!text-white !ring-white/40 hover:!bg-white/10"
                    >
                      Appeler le {site.phoneDisplay}
                    </BookingButton>
                  </div>
                </div>
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-accent/10 ring-1 ring-accent/10 sm:p-7">
                <div className="mb-4 flex justify-center">
                  <span className="rounded-full bg-accent px-3 py-1.5">
                    <GoogleRating variant="dark" />
                  </span>
                </div>
                {service && (
                  <>
                    <p className="text-sm font-semibold text-accent">{service.title}</p>
                    <p className="mt-1 font-serif text-3xl font-bold text-ink">{service.price}</p>
                  </>
                )}
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Le prix exact dépend de la surface et de l&apos;état des supports. Il figure ligne
                  par ligne sur votre devis, gratuit et sans engagement.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-ink">
                  <li className="flex items-center gap-2"><CheckIcon className="text-accent" /> Déplacement et devis gratuits</li>
                  <li className="flex items-center gap-2"><CheckIcon className="text-accent" /> Réponse sous 24 h</li>
                  <li className="flex items-center gap-2"><CheckIcon className="text-accent" /> Assuré RC Pro</li>
                </ul>
                <div className="mt-5 flex flex-col gap-2">
                  <BookingButton source={`blog_${post.slug}`} action="form" variant="primary" withArrow className="w-full">
                    Demander un devis gratuit
                  </BookingButton>
                  <BookingButton source={`blog_${post.slug}`} action="phone" variant="ghost" withIcon className="w-full">
                    Appeler le {site.phoneDisplay}
                  </BookingButton>
                </div>
              </div>
              {servicePage && (
                <Link
                  href={`/${servicePage}/`}
                  className="block rounded-3xl bg-sage-soft p-5 text-sm font-bold text-accent ring-1 ring-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Voir la prestation « {service?.title} » →
                </Link>
              )}
              <Link
                href="/blog/"
                className="block rounded-3xl bg-white p-5 text-center text-sm font-bold text-ink shadow-md ring-1 ring-accent/15 hover:bg-sage-soft"
              >
                ← Tous les articles du blog
              </Link>
            </aside>
          </div>
        </section>

        {related.length > 0 && (
          <section className="bg-bg py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                À lire <span className="text-accent">aussi</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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
