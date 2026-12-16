import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, beforeAfter, reviews, services } from "../lib/site";
import { localPages } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { abs } from "../lib/seo";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Contact } from "../components/Contact";
import { BookingButton } from "../components/BookingButton";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";
import { GoogleRating } from "../components/GoogleRating";
import { Decoration } from "../components/Decoration";
import { CheckIcon, StarIcon } from "../components/icons";
import { GoogleG } from "../components/GoogleG";
import { PhotoGallery } from "../components/PhotoGallery";
import { Faq } from "../components/Faq";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { photosForPage } from "../lib/service-photos";
import { variantsByService, variantPhotos } from "../lib/service-variants";
import { ServiceVariants } from "../components/ServiceVariants";
import { Partenaires } from "../components/Partenaires";

// Pages statiques : seules les adresses listées existent, le reste renvoie 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return localPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = localPages.find((p) => p.slug === slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: `/${page.slug}/`,
      title: `${page.title} — ${site.name}`,
      description: page.description,
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function LocalPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = localPages.find((p) => p.slug === slug);
  if (!page) notFound();

  const service = services.find((s) => s.id === page.serviceId);
  const photos = photosForPage(page, 12);
  const variants = (variantsByService[page.serviceId] ?? []).map((v) => ({
    icon: v.icon,
    title: v.title,
    text: v.text,
    photos: variantPhotos(v).map((p) => ({ src: p.src, alt: p.alt })),
  }));
  const cover = page.heroPhoto ?? photos[0];
  const second = page.heroPhoto2 ?? photos[1];
  const transformations = page.beforeAfter
    .map((k) => beforeAfter.find((b) => b.after.includes(k)))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));
  const picked = page.reviewAuthors
    .map((a) => reviews.find((r) => r.author === a))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  const others = localPages.filter((p) => p.slug !== page.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      serviceType: service?.title ?? page.h1,
      description: page.description,
      url: abs(`/${page.slug}/`),
      provider: { "@type": "HousePainter", name: site.name, url: abs("/") },
      areaServed: site.areas.map((a) => ({ "@type": "City", name: a })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: abs("/") },
        { "@type": "ListItem", position: 2, name: page.h1, item: abs(`/${page.slug}/`) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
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
        {/* En-tête */}
        <section className="relative overflow-hidden bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] text-white">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cta/10" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <span className="inline-block rounded-full bg-cta px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink shadow-md">
                {service?.title ?? "Prestation"}
              </span>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-tight sm:text-5xl">{page.h1}</h1>
              <span aria-hidden className="mt-5 block h-1 w-20 rounded-full bg-cta" />
              <ul className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                <li className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/25 backdrop-blur-sm">
                  <GoogleRating variant="dark" />
                </li>
                <li className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/25 backdrop-blur-sm">✓ Assuré RC Pro</li>
                <li className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/25 backdrop-blur-sm">✓ Devis gratuit sous 24 h</li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookingButton source={`local_${page.slug}`} action="form" variant="primary" withArrow>
                  Demander un devis gratuit
                </BookingButton>
                <BookingButton
                  source={`local_${page.slug}`}
                  action="phone"
                  variant="ghost"
                  withIcon
                  className="!text-white !ring-white/40 hover:!bg-white/10"
                >
                  Appeler le {site.phoneDisplay}
                </BookingButton>
              </div>
            </div>
            {cover && (
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(cover.src)}
                  alt={cover.alt}
                  className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-black/30 ring-4 ring-white/20"
                />
                {second && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset(second.src)}
                      alt={second.alt}
                      className="absolute -bottom-6 -left-4 hidden aspect-square w-36 rounded-3xl border-4 border-white object-cover shadow-xl sm:block"
                    />
                  </>
                )}
                <span className="absolute right-4 top-4 rounded-full bg-cta px-4 py-2 text-xs font-extrabold text-ink shadow-lg">
                  📍 Bourges et {site.radiusKm} km
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Avantages */}
        <section className="bg-bg pt-10 sm:pt-14">
          <ul className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {[
              { emoji: "👤", title: "Un seul intervenant", text: "Le même peintre du devis à la finition." },
              { emoji: "🧹", title: "Chantier propre", text: "Sols et mobilier protégés, nettoyage en fin de chantier." },
              { emoji: "⚡", title: "Devis sous 24 h", text: "Clair, détaillé, gratuit et sans engagement." },
              { emoji: "🛡️", title: "Assuré RC Pro", text: "Vous êtes couvert pendant toute l'intervention." },
            ].map((a) => (
              <li
                key={a.title}
                className="flex items-start gap-4 rounded-3xl bg-white p-5 shadow-lg shadow-accent/10 ring-1 ring-accent/10"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-soft text-2xl">
                  {a.emoji}
                </span>
                <span>
                  <span className="block font-serif text-base font-bold text-accent">{a.title}</span>
                  <span className="mt-1 block text-sm leading-snug text-ink-soft">{a.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Présentation */}
        <section className="bg-bg pb-16 pt-12 sm:pb-20 sm:pt-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
                Notre <span className="text-accent">savoir-faire</span>
              </h2>
              <span aria-hidden className="mt-4 block h-1 w-16 rounded-full bg-cta" />
              <div className="mt-6 space-y-5">
                {page.intro.map((t, i) => (
                  <p key={i} className="max-w-prose text-lg leading-8 text-ink/85">
                    {t}
                  </p>
                ))}
              </div>
            </div>
            <aside className="h-fit rounded-[2rem] bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] p-7 text-white shadow-2xl shadow-accent/25">
              <p className="text-sm font-semibold text-white/80">Tarif indicatif</p>
              <p className="mt-1 font-serif text-4xl font-bold text-cta">{page.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Le prix exact dépend de la surface et de l&apos;état des supports. Il figure ligne par
                ligne sur votre devis, gratuit et sans engagement.
              </p>
              <div className="mt-5">
                <BookingButton source={`local_${page.slug}_price`} action="form" variant="primary" withArrow className="w-full">
                  Obtenir mon devis
                </BookingButton>
              </div>
            </aside>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Dans quels cas <span className="text-accent">faire appel à nous ?</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {page.forWho.map((t) => (
                <li key={t} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-lg shadow-accent/10 ring-1 ring-accent/10">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-soft text-accent">
                    <CheckIcon className="text-xl" />
                  </span>
                  <span className="font-medium text-ink">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Variantes : pastilles cliquables avec photos */}
        {variants.length > 0 && (
          <section className="bg-sage-soft py-16 sm:py-20">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                Choisissez <span className="text-accent">votre cas</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">
                Touchez une pastille pour voir le détail et des photos de chantiers.
              </p>
              <div className="mt-8">
                <ServiceVariants variants={variants} source={`local_${page.slug}`} />
              </div>
            </div>
          </section>
        )}

        {/* Projet déco complet : conseil, planche visuelle, chantier + photos (remplace le déroulé) */}
        {page.serviceId === "decoration-couleur" && <Decoration />}

        {/* Déroulé */}
        {page.serviceId !== "decoration-couleur" && (
          <section className="bg-sage-soft py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                Comment se déroule <span className="text-accent">le chantier</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {page.steps.map((st, i) => (
                  <li key={st.title} className="relative rounded-3xl bg-white p-6 pt-9 shadow-lg shadow-accent/10 ring-1 ring-accent/10">
                    <span className="absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-full bg-cta font-serif text-xl font-bold text-ink shadow-md">
                      {i + 1}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-accent">{st.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{st.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Chantiers réels */}
        {photos.length > 0 && (
          <section className="bg-bg py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                Nos <span className="text-accent">chantiers</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">Faites glisser les photos sur le côté, cliquez pour agrandir.</p>
              <div className="mt-10">
                <PhotoGallery photos={photos.map((p) => ({ src: p.src, alt: p.alt }))} />
              </div>
              <div className="mt-10 text-center">
                <Link href="/realisations/" className="inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-accent/30 transition-transform hover:scale-105">
                  Voir toutes nos réalisations →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Avant / après */}
        {transformations.length > 0 && (
          <section className="bg-sage-soft py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                La transformation, <span className="text-accent">en images</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {transformations.map((t) => (
                  <figure key={t.after}>
                    <div className="rounded-3xl bg-cta p-[3px] shadow-xl shadow-accent/15">
                      <div className="overflow-hidden rounded-[1.4rem]">
                        <BeforeAfterSlider before={t.before} after={t.after} beforeAlt={t.beforeAlt} afterAlt={t.afterAlt} />
                      </div>
                    </div>
                    <figcaption className="mt-3 text-center font-semibold text-ink">{t.title}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Avis */}
        {picked.length > 0 && (
          <section className="bg-bg py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                Ce que disent <span className="text-accent">nos clients</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {picked.map((r) => (
                  <blockquote key={r.author} className="flex flex-col rounded-3xl bg-white p-6 shadow-lg shadow-accent/10 ring-1 ring-accent/10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-bg-soft px-3 py-1.5 text-xs font-bold text-ink ring-1 ring-accent/15">
                        <GoogleG className="h-4 w-4" /> Avis Google
                      </span>
                      <span className="flex gap-0.5 text-[#f5a623]">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <StarIcon key={j} className="text-sm" />
                        ))}
                      </span>
                    </div>
                    <p className="mt-4 flex-1 text-base leading-7 text-ink/85">“{r.text}”</p>
                    <footer className="mt-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-bold text-white">
                        {r.author.charAt(0)}
                      </span>
                      <span className="font-semibold text-ink">{r.author}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Fournisseurs partenaires */}
        {page.serviceId === "mise-en-peinture" && <Partenaires />}

        {/* FAQ */}
        <section className="bg-sage-soft py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Questions <span className="text-accent">fréquentes</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <div className="mt-10">
              <Faq items={page.faqs} embedded />
            </div>
          </div>
        </section>

        {/* Zone d'intervention */}
        <section className="bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] py-16 text-center text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Zone <span className="text-cta">d&apos;intervention</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/90">
              Basés à {site.address.city}, nous intervenons à {site.city} et dans un rayon de {site.radiusKm} km.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
              {site.areas.map((a) => (
                <li key={a} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/25 backdrop-blur-sm">
                  📍 {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/75">
              Votre commune n&apos;est pas dans la liste ? Contactez-nous, nous étudions chaque demande.
            </p>
          </div>
        </section>

        {/* Autres prestations */}
        <section className="bg-bg py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Nos autres <span className="text-accent">prestations</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => {
                const c = o.heroPhoto ?? photosForPage(o, 1)[0];
                return (
                  <li key={o.slug}>
                    <Link
                      href={`/${o.slug}/`}
                      className="group relative block aspect-[4/3] overflow-hidden rounded-[2rem] bg-accent shadow-xl shadow-accent/20 ring-4 ring-white transition-all duration-300 hover:-translate-y-1 hover:ring-cta"
                    >
                      {c && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={asset(c.src)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      )}
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1b3417]/80 via-transparent to-[#1b3417]/20" />
                      <span className="absolute left-4 top-4 rounded-full bg-cta px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-ink shadow-md">
                        {o.price}
                      </span>
                      <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white/95 py-2.5 pl-4 pr-2.5 shadow-lg backdrop-blur-sm">
                        <span className="font-serif text-base font-bold leading-tight text-accent sm:text-lg">{o.title}</span>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cta font-bold text-ink transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
