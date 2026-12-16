import type { Metadata } from "next";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Gallery } from "../components/Gallery";
import { Contact } from "../components/Contact";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";

const description = `Photos de chantiers réalisés par ${site.name} à ${site.city} et dans le Cher : peinture, ratissage, bandes à placo, pose de sol.`;

export const metadata: Metadata = {
  title: "Nos réalisations : chantiers de peinture à Bourges",
  description,
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
  return (
    <>
      <Header home={false} />
      <main>
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
