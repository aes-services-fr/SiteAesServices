import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, gallery, beforeAfter, reviews, services } from "../lib/site";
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
  const photos = page.photos
    .map((k) => gallery.find((g) => g.src.includes(k)))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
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
        {/* Titre + appel à l'action */}
        <section className="bg-ink text-bg">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <nav aria-label="Fil d'Ariane" className="text-sm text-bg/70">
              <Link href="/" className="hover:text-bg">
                Accueil
              </Link>{" "}
              <span aria-hidden>/</span> <span>{service?.title ?? page.h1}</span>
            </nav>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
              {page.h1}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-bg/85">
              <GoogleRating variant="dark" />
              <span className="flex items-center gap-1.5">
                <CheckIcon className="text-accent-soft" /> Assuré RC Pro
              </span>
              <span className="flex items-center gap-1.5">
                <CheckIcon className="text-accent-soft" /> Devis gratuit sous 24h
              </span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookingButton source={`local_${page.slug}`} action="form" variant="primary" withArrow>
                Demander un devis gratuit
              </BookingButton>
              <BookingButton
                source={`local_${page.slug}`}
                action="phone"
                variant="ghost"
                withIcon
                className="!text-bg !ring-white/30 hover:!bg-white/10"
              >
                Appeler le {site.phoneDisplay}
              </BookingButton>
            </div>
          </div>
        </section>

        {/* Présentation */}
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-ink-soft">
            {page.intro.map((t, i) => (
              <p key={i} className="max-w-prose text-base leading-relaxed">
                {t}
              </p>
            ))}
            <h2 className="pt-4 font-serif text-2xl font-bold text-ink">
              Dans quels cas faire appel à nous ?
            </h2>
            <ul className="space-y-2">
              {page.forWho.map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckIcon className="mt-1 shrink-0 text-accent" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <aside className="h-fit rounded-2xl border border-line bg-white p-6 shadow-sm">
              <p className="text-sm text-ink-soft">Tarif indicatif</p>
              <p className="mt-1 font-serif text-3xl font-bold text-ink">{page.price}</p>
              <p className="mt-3 text-sm text-ink-soft">
                Le prix exact dépend de la surface et de l&apos;état des supports. Il figure ligne par
                ligne sur votre devis, gratuit et sans engagement.
              </p>
              <div className="mt-5">
                <BookingButton source={`local_${page.slug}_price`} action="form" variant="primary" withArrow className="w-full">
                  Obtenir mon devis
                </BookingButton>
              </div>
            </aside>
            {page.heroPhoto && (
              <figure className="overflow-hidden rounded-2xl border border-line bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(page.heroPhoto.src)}
                  alt={page.heroPhoto.alt}
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="px-4 py-2 text-xs text-ink-soft">
                  {page.heroPhoto.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* Projet déco complet : conseil, planche visuelle, chantier + photos (remplace le déroulé) */}
        {page.serviceId === "decoration-couleur" && <Decoration />}

        {/* Déroulé */}
        {page.serviceId !== "decoration-couleur" && (
        <section className="bg-bg-soft py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Comment se déroule le chantier
            </h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {page.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        )}

        {/* Chantiers réels */}
        {photos.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Nos chantiers
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {photos.map((g) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={g.src}
                  src={asset(g.src)}
                  alt={g.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              ))}
            </div>
          </section>
        )}

        {/* Avant / après */}
        {transformations.length > 0 && (
          <section className="bg-bg-soft py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
                Avant / après
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {transformations.map((t) => (
                  <figure key={t.after} className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(t.before)} alt={t.beforeAlt} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
                      <span className="absolute left-2 top-2 rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-bg">Avant</span>
                    </div>
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(t.after)} alt={t.afterAlt} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
                      <span className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-white">Après</span>
                    </div>
                    <figcaption className="col-span-2 text-sm font-semibold text-ink">{t.title}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Avis */}
        {picked.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Ce que disent nos clients
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {picked.map((r) => (
                <blockquote key={r.author} className="rounded-2xl border border-line bg-white p-5">
                  <div className="flex gap-0.5 text-[#f5a623]">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <StarIcon key={j} className="text-sm" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">“{r.text}”</p>
                  <footer className="mt-3 text-sm font-semibold text-ink">{r.author}</footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="bg-bg-soft py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">Questions fréquentes</h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
              {page.faqs.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="cursor-pointer list-none font-semibold text-ink">{f.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Zone + autres prestations */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink">Zone d&apos;intervention</h2>
              <p className="mt-3 text-ink-soft">
                Basés à {site.address.city}, nous intervenons à {site.city} et dans un rayon de{" "}
                {site.radiusKm} km : {site.areas.join(", ")}.
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                Votre commune n&apos;est pas dans la liste ? Contactez-nous, nous étudions chaque demande.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink">Nos autres prestations</h2>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/${o.slug}/`} className="font-semibold text-accent underline-offset-4 hover:underline">
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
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
