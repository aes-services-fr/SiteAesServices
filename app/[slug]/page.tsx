import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, beforeAfter, services, chantierVideos } from "../lib/site";
import { localPages } from "../lib/pages-locales";
import { Photo } from "../components/Photo";
import { abs } from "../lib/seo";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Contact } from "../components/Contact";
import type { Travaux } from "../components/ContactForm";
import { BookingButton } from "../components/BookingButton";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";
import { GoogleRating } from "../components/GoogleRating";
import { Decoration } from "../components/Decoration";
import { CheckIcon } from "../components/icons";
import { Reviews } from "../components/Reviews";
import { ServiceVideos } from "../components/ServiceVideos";
import { PhotoGallery } from "../components/PhotoGallery";
import { Faq } from "../components/Faq";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { photosForPage } from "../lib/service-photos";
import { variantsByService, variantPhotos } from "../lib/service-variants";
import { ServiceVariants } from "../components/ServiceVariants";
import { Partenaires } from "../components/Partenaires";

// Prestation de la page, déjà cochée dans le formulaire de devis.
const TRAVAUX_PAR_PRESTATION: Record<string, Travaux> = {
  "mise-en-peinture": "Peinture",
  "ratissage-poncage": "Ratissage",
  "bandes-placo": "Bandes à placo",
  "pose-de-sol": "Pose de sol",
  "decoration-couleur": "Projet déco",
  "peinture-exterieure": "Extérieur",
};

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
  const clips = chantierVideos
    .filter((v) => v.services.includes(page.serviceId))
    .map(({ src, poster, label, city, alt, speed }) => ({ src, poster, label, city, alt, speed }));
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
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-9 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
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
                <Photo
                  src={cover.src}
                  sizes="(min-width: 1152px) 500px, (min-width: 480px) 448px, 92vw"
                  ratio={4 / 5}
                  alt={cover.alt}
                  className="aspect-[4/3] w-full rounded-[2rem] object-cover sm:aspect-[4/5] shadow-2xl shadow-black/30 ring-4 ring-white/20"
                />
                {second && (
                  <>
                    <Photo
                      src={second.src}
                      sizes="144px"
                      ratio={1}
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
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4">
            {[
              { emoji: "👤", title: "Un seul interlocuteur", text: "Le même peintre du devis à la finition." },
              { emoji: "🧹", title: "Chantier propre", text: "Sols et mobilier protégés, nettoyage en fin de chantier." },
              { emoji: "⚡", title: "Devis sous 24 h", text: "Clair, détaillé, gratuit et sans engagement." },
              { emoji: "🛡️", title: "Assuré RC Pro", text: "Vous êtes couvert pendant toute l'intervention." },
            ].map((a) => (
              <li
                key={a.title}
                className="flex flex-col items-start gap-2 rounded-3xl bg-white p-4 shadow-lg sm:flex-row sm:gap-4 sm:p-5 shadow-accent/10 ring-1 ring-accent/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sage-soft text-xl sm:h-12 sm:w-12 sm:text-2xl">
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
                Mon <span className="text-accent">savoir-faire</span>
              </h2>
              <span aria-hidden className="mt-4 block h-1 w-16 rounded-full bg-cta" />
              <div className="mt-6 space-y-5">
                {page.intro.map((t, i) => (
                  <p key={i} className="max-w-prose text-[17px] leading-7 text-ink/85 sm:text-lg sm:leading-8">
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
                  Demander un devis gratuit
                </BookingButton>
              </div>
            </aside>
          </div>

          <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Dans quels cas <span className="text-accent">faire appel à moi ?</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <ul className="mt-7 grid gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4">
              {page.forWho.map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-3xl bg-white p-3.5 shadow-lg sm:gap-4 sm:p-5 shadow-accent/10 ring-1 ring-accent/10">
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
          <section className="bg-sage-soft py-11 sm:py-20">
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
          <section className="bg-sage-soft py-11 sm:py-20">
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

        {/* Vidéos de chantier en lien avec la prestation */}
        {clips.length > 0 && (
          <section className="bg-sage-soft py-11 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                Le travail <span className="text-accent">en vidéo</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">Des extraits de vrais chantiers, au rythme du geste.</p>
              <div className="mt-10">
                <ServiceVideos clips={clips} />
              </div>
            </div>
          </section>
        )}

        {/* Chantiers réels */}
        {photos.length > 0 && (
          <section className="bg-bg py-11 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                Mes <span className="text-accent">chantiers</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">Faites glisser les photos sur le côté, cliquez pour agrandir.</p>
              <div className="mt-10">
                <PhotoGallery photos={photos.map((p) => ({ src: p.src, alt: p.alt }))} />
              </div>
              <div className="mt-10 text-center">
                <Link href="/realisations/" className="inline-block rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-accent/30 transition-transform hover:scale-105">
                  Voir toutes mes réalisations →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Avant / après */}
        {transformations.length > 0 && (
          <section className="bg-sage-soft py-11 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
                La transformation, <span className="text-accent">en images</span>
              </h2>
              <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {transformations.map((t, i) => (
                  <figure key={t.after} className={i > 1 ? "hidden md:block" : undefined}>
                    <div className="rounded-3xl bg-cta p-[3px] shadow-xl shadow-accent/15">
                      <div className="overflow-hidden rounded-[1.4rem]">
                        <BeforeAfterSlider before={t.before} after={t.after} beforeAlt={t.beforeAlt} afterAlt={t.afterAlt} />
                      </div>
                    </div>
                    <figcaption className="mt-3 text-center font-semibold text-ink">{t.title}</figcaption>
                  </figure>
                ))}
              </div>
              {transformations.length > 2 && (
                <p className="mt-8 text-center md:hidden">
                  <Link href="/realisations/#avant-apres" className="font-bold text-accent underline underline-offset-4">
                    Voir les autres avant/après
                  </Link>
                </p>
              )}
            </div>
          </section>
        )}

        {/* Avis : même présentation (Trustindex) que sur l'accueil */}
        <Reviews bg="bg-bg" />

        {/* Fournisseurs partenaires */}
        {page.serviceId === "mise-en-peinture" && <Partenaires />}

        {/* FAQ */}
        <section className="bg-sage-soft py-11 sm:py-20">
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
              Installé à {site.address.city}, j'interviens à {site.city} et dans un rayon de {site.radiusKm} km.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
              {site.areas.map((a) => (
                <li key={a} className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/25 backdrop-blur-sm">
                  📍 {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/75">
              Votre commune n&apos;est pas dans la liste ? Contactez-moi, j'étudie chaque demande.
            </p>
          </div>
        </section>

        {/* Autres prestations */}
        <section className="bg-bg py-11 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Mes autres <span className="text-accent">prestations</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
              {others.map((o) => {
                const c = o.heroPhoto ?? photosForPage(o, 1)[0];
                return (
                  <li key={o.slug}>
                    <Link
                      href={`/${o.slug}/`}
                      className="group relative block aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] sm:rounded-[2rem] bg-accent shadow-xl shadow-accent/20 ring-4 ring-white transition-all duration-300 hover:-translate-y-1 hover:ring-cta"
                    >
                      {c && (
                        <Photo src={c.src} sizes="(min-width: 1152px) 360px, (min-width: 640px) 46vw, 92vw" ratio={4 / 3} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      )}
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1b3417]/80 via-transparent to-[#1b3417]/20" />
                      <span className="absolute left-2 top-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow-md sm:left-4 sm:top-4">
                        {o.price}
                      </span>
                      <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-3 py-2.5 sm:inset-x-3 sm:bottom-3 sm:pl-4 sm:pr-2.5 shadow-lg backdrop-blur-sm">
                        <span className="font-serif text-[15px] font-bold leading-tight text-accent sm:text-lg">{o.title}</span>
                        <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-white transition-transform sm:flex group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <Contact travaux={TRAVAUX_PAR_PRESTATION[page.serviceId]} />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
