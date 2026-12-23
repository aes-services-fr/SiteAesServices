import type { Metadata } from "next";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BeforeAfter } from "../components/BeforeAfter";
import { RealisationsExplorer } from "../components/RealisationsExplorer";
import { categories } from "../lib/realisations-categories";
import { PageHero } from "../components/PageHero";
import { Bloc } from "../components/Bloc";
import { Boutons } from "../components/Boutons";
import { Contact } from "../components/Contact";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";

const description = `Photos de chantiers réalisés par ${site.name} à ${site.city} et dans le Cher : peinture, ratissage, bandes à placo, pose de sol. Avant/après et réalisations par pièce.`;

export const metadata: Metadata = {
  title: "Mes réalisations : chantiers de peinture à Bourges et dans le Cher",
  description,
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
  return (
    <>
      <Header home={false} />
      <main>
        <PageHero
          title="Mes"
          accent="réalisations"
          intro={`Salon, cuisine, chambre, couloir, cage d'escalier, locaux professionnels, façade et volets : découvrez en images les chantiers de peinture que je réalise à ${site.address.city}, Bourges et dans tout le Cher.`}
          note="Choisissez une catégorie, faites défiler les photos et cliquez pour les agrandir."
        >
          <nav aria-label="Catégories de pièces" className="mt-8">
            <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {categories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-flex min-h-12 items-center rounded-full bg-white px-5 text-base font-semibold text-ink transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </PageHero>

        <RealisationsExplorer />
        <BeforeAfter bg={categories.length % 2 ? "bg-bg" : "bg-white"} />
        <div className="fond-vert">
          <Bloc
            titre="Un projet"
            accent="en tête ?"
            sous="Recevez votre devis gratuit, sans engagement, pour votre prochain chantier de peinture."
          >
            <Boutons source="realisations_cta" className="-mt-3 sm:-mt-7" />
          </Bloc>
        </div>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
