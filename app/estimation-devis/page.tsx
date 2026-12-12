import type { Metadata } from "next";
import Link from "next/link";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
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
        <section className="bg-ink text-bg">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <nav aria-label="Fil d'Ariane" className="text-sm text-bg/70">
              <Link href="/" className="hover:text-bg">
                Accueil
              </Link>{" "}
              <span aria-hidden>/</span> <span>Estimer mes travaux</span>
            </nav>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
              Estimez le budget de vos travaux en 2 minutes
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-bg/80">
              Indiquez votre pièce, vos travaux et vos surfaces : vous obtenez un ordre de prix de la
              prestation, TVA 10 % incluse. C&apos;est gratuit, sans engagement et sans coordonnées à laisser.
            </p>
            <p className="mt-3 max-w-2xl text-sm text-bg/70">
              Estimation approximative, hors fournitures, protection et bâchage. Seul un devis officiel fait foi.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Estimateur />
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
