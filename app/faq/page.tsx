import type { Metadata } from "next";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PageHero } from "../components/PageHero";
import { Faq } from "../components/Faq";
import { Contact } from "../components/Contact";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";

const description = `Vos questions fréquentes sur les travaux de peinture, le ratissage, les bandes à placo et la pose de sol avec ${site.name} à ${site.city}.`;

export const metadata: Metadata = {
  title: "Questions fréquentes : travaux de peinture à Bourges",
  description,
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <Header home={false} />
      <main>
        <PageHero
          title="Vos questions"
          accent="fréquentes"
          intro="Prix, délais, préparation des murs, déroulement du chantier : retrouvez les réponses aux questions que l'on nous pose le plus souvent."
        />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
