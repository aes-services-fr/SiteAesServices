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
          intro="Indiquez votre pièce, vos travaux et vos surfaces : vous obtenez un ordre d'idée de la prestation."
          note="Estimation approximative, hors fournitures, protection et bâchage. Seul un devis officiel fait foi."
        >
          <p className="mt-6 text-balance text-lg font-semibold text-accent">2 minutes chrono, gratuit, sans engagement.</p>
        </PageHero>

        <section className="fond-vert px-3 py-12 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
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
