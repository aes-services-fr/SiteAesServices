import type { Metadata } from "next";
import type { ReactElement } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, beforeAfter, services, chantierVideos, PRIX_NOTE, PRIX_NOTE_PEINTURE } from "../lib/site";
import { localPages } from "../lib/pages-locales";
import { Photo } from "../components/Photo";
import { abs } from "../lib/seo";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Contact } from "../components/Contact";
import type { Travaux } from "../components/ContactForm";
import { PageHero } from "../components/PageHero";
import { Alterne, Bloc } from "../components/Bloc";
import { Boutons } from "../components/Boutons";
import { Etapes } from "../components/Etapes";
import { Communes } from "../components/Communes";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";
import { GoogleRating } from "../components/GoogleRating";
import { Decoration } from "../components/Decoration";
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

const AVANTAGES = [
  { title: "Un seul interlocuteur", text: "Le même peintre du devis à la finition." },
  { title: "Chantier propre", text: "Sols et mobilier protégés, nettoyage en fin de chantier." },
  { title: "Réponse sous 24 h", text: "Puis un devis clair, détaillé, gratuit et sans engagement." },
  { title: "Assuré RC Pro", text: "Vous êtes couvert pendant toute l'intervention." },
];

const lien =
  "inline-flex min-h-11 items-center text-lg font-semibold text-accent underline-offset-4 hover:underline";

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

  // Une photo différente par prestation, même quand deux pages partagent leur première photo.
  const vignettes: { src: string }[] = [];
  for (const o of others) {
    const choix = [...(o.heroPhoto ? [o.heroPhoto] : []), ...photosForPage(o)];
    vignettes.push(choix.find((p) => !vignettes.some((v) => v?.src === p.src)) ?? choix[0]);
  }

  // Parties de la page, dans l'ordre. Une partie sans contenu est simplement sautée.
  const parties: (ReactElement | false)[] = [
    <section key="savoir-faire" className="px-5 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2 className="titre text-ink">
            Mon <span className="text-accent">savoir-faire</span>
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
            {page.intro.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </div>
        <ul className="mt-12 grid gap-x-10 border-t border-line sm:mt-20 sm:grid-cols-2 sm:border-0 lg:grid-cols-4">
          {AVANTAGES.map((a) => (
            <li key={a.title} className="border-b border-line py-5 sm:border-b-0 sm:border-t sm:py-6">
              <h3 className="text-xl font-bold text-ink">{a.title}</h3>
              <p className="mt-1.5 text-base leading-snug text-ink-soft">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>,
    <Bloc key="cas" titre="Dans quels cas" accent="faire appel à moi ?" etroit>
      <ul className="divide-y divide-line border-y border-line text-lg font-semibold leading-snug text-ink sm:text-xl">
        {page.forWho.map((t) => (
          <li key={t} className="py-5">
            {t}
          </li>
        ))}
      </ul>
    </Bloc>,
    variants.length > 0 && (
      <Bloc key="variantes" titre="Choisissez" accent="votre cas" sous="Touchez un bouton pour voir le détail et des photos de chantiers.">
        <ServiceVariants variants={variants} source={`local_${page.slug}`} />
      </Bloc>
    ),
    // Projet déco complet : conseil, planche visuelle, chantier et photos remplacent le déroulé.
    page.serviceId === "decoration-couleur" ? (
      <Decoration key="deroule" />
    ) : (
      <Bloc key="deroule" titre="Comment se déroule" accent="le chantier">
        <Etapes etapes={page.steps} />
      </Bloc>
    ),
    <Bloc
      key="tarif"
      titre={page.price}
      etroit
      sous="Le prix exact dépend de la surface et de l'état des supports. Il figure ligne par ligne sur votre devis, gratuit et sans engagement."
    >
      <Boutons source={`local_${page.slug}_price`} className="-mt-3 sm:-mt-7" />
      {page.price !== "Sur devis" && (
        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-snug text-ink-soft">
          {page.serviceId === "mise-en-peinture" && `${PRIX_NOTE_PEINTURE} `}
          {PRIX_NOTE}
        </p>
      )}
    </Bloc>,
    clips.length > 0 && (
      <Bloc key="videos" titre="Le travail" accent="en vidéo" sous="Des extraits de vrais chantiers, au rythme du geste.">
        <ServiceVideos clips={clips} />
      </Bloc>
    ),
    photos.length > 0 && (
      <Bloc key="chantiers" titre="Mes" accent="chantiers" sous="Faites glisser les photos sur le côté, touchez pour agrandir.">
        <PhotoGallery photos={photos.map((p) => ({ src: p.src, alt: p.alt }))} />
        <p className="mt-6 text-center">
          <Link href="/realisations/" className={lien}>
            Voir toutes mes réalisations&nbsp;›
          </Link>
        </p>
      </Bloc>
    ),
    transformations.length > 0 && (
      <Bloc key="avant-apres" titre="La transformation," accent="en images" sous="Faites glisser le trait pour comparer.">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-10">
          {transformations.map((t, i) => (
            <figure key={t.after} className={`w-full md:w-[calc(50%-0.75rem)] ${i > 1 ? "hidden md:block" : ""}`}>
              <BeforeAfterSlider before={t.before} after={t.after} beforeAlt={t.beforeAlt} afterAlt={t.afterAlt} />
              <figcaption className="mt-4 text-center">
                <span className="block text-xl font-bold text-ink">{t.title}</span>
                <span className="block text-base text-ink-soft">{t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {transformations.length > 2 && (
          <p className="mt-6 text-center md:hidden">
            <Link href="/realisations/#avant-apres" className={lien}>
              Voir les autres avant/après&nbsp;›
            </Link>
          </p>
        )}
      </Bloc>
    ),
    <Reviews key="avis" bg="" />,
    page.serviceId === "mise-en-peinture" && <Partenaires key="partenaires" />,
    <Bloc key="faq" titre="Questions" accent="fréquentes" etroit>
      <Faq items={page.faqs} embedded />
    </Bloc>,
    <Bloc
      key="zone"
      titre="Zone"
      accent="d'intervention"
      sous={`Installé à ${site.address.city}, j'interviens à ${site.city} et dans un rayon de ${site.radiusKm} km.`}
    >
      <Communes className="-mt-3 sm:-mt-7" />
    </Bloc>,
    <Bloc key="autres" titre="Mes autres" accent="prestations">
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-6 sm:gap-x-6 sm:gap-y-12">
        {others.map((o, i) => {
          const c = vignettes[i];
          return (
            <li key={o.slug} className={i === 0 ? "col-span-2 sm:col-span-3" : i === 1 ? "sm:col-span-3" : "sm:col-span-2"}>
              <Link href={`/${o.slug}/`} className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <span className="block aspect-[4/3] overflow-hidden rounded-2xl bg-bg-soft sm:rounded-3xl">
                  {c && (
                    <Photo
                      src={c.src}
                      sizes="(min-width: 1152px) 564px, (min-width: 640px) 48vw, 92vw"
                      ratio={4 / 3}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-tight text-ink sm:text-2xl">
                  {services.find((s) => s.id === o.serviceId)?.title ?? o.title}
                </h3>
                <span className="mt-1 block text-base text-ink-soft">{o.price}</span>
                <span className="mt-1 block text-base font-semibold text-accent underline-offset-4 group-hover:underline">
                  En savoir plus&nbsp;›
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Bloc>,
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
        <PageHero texte={page.h1} intro={`${page.price === "Sur devis" ? "" : `${page.price}. `}Devis gratuit, réponse sous 24\u00a0h. Un seul interlocuteur du début à la fin.`}>
          <Boutons source={`local_${page.slug}`} className="mt-8" />
          <GoogleRating className="mt-3 min-h-11" />
        </PageHero>
        {cover && (
          <div className="overflow-hidden bg-bg px-3 pb-10 sm:px-6 sm:pb-20">
            <div className="photo-grandit mx-auto grid max-w-6xl gap-3 sm:gap-5 md:grid-cols-2">
              <Photo
                src={cover.src}
                sizes="(min-width: 1152px) 566px, (min-width: 768px) 48vw, 94vw"
                ratio={1}
                alt={cover.alt}
                fetchPriority="high"
                className="aspect-square w-full rounded-3xl object-cover sm:rounded-[2rem]"
              />
              {second && (
                <Photo
                  src={second.src}
                  sizes="(min-width: 1152px) 566px, 48vw"
                  ratio={1}
                  alt={second.alt}
                  className="hidden aspect-square w-full rounded-[2rem] object-cover md:block"
                />
              )}
            </div>
          </div>
        )}
        <Alterne parties={parties} verts={["tarif", "zone"]} />
        <Contact travaux={TRAVAUX_PAR_PRESTATION[page.serviceId]} />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
