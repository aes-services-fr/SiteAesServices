import type { Metadata } from "next";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PageHero } from "../components/PageHero";
import { Contact } from "../components/Contact";
import { Estimateur } from "../components/Estimateur";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";

const description = `Estimez en 2 minutes le budget de vos travaux de peinture, ratissage, bandes à placo ou pose de sol à ${site.city} et dans le Cher. Ordre d'idée gratuit, devis officiel sur demande.`;

export const metadata: Metadata = {
  title: "Estimer le prix de mes travaux de peinture et pose de sol à Bourges",
  description,
  alternates: { canonical: "/estimation-devis/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/estimation-devis/",
    title: `Estimer mes travaux — ${site.name}`,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function EstimationPage() {
  return (
    <>
      <Header home={false} />
      <main>
        <PageHero
          title="Estimez le budget de"
          accent="vos travaux"
          intro="Indiquez votre pièce, vos travaux et vos surfaces : vous obtenez un ordre de prix de la prestation, TVA 10 % incluse. Gratuit, sans engagement et sans coordonnées à laisser."
          note="Estimation approximative, hors fournitures, protection et bâchage. Seul un devis officiel fait foi."
        >
          <ul className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            {["2 minutes chrono", "Gratuit", "Sans engagement"].map((t) => (
              <li key={t} className="rounded-full bg-white/12 px-5 py-2 ring-1 ring-white/25 backdrop-blur-sm">
                ✓ {t}
              </li>
            ))}
          </ul>
        </PageHero>

        <section className="bg-bg-soft py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Estimateur />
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
