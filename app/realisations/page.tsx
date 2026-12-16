import type { Metadata } from "next";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BeforeAfter } from "../components/BeforeAfter";
import { RealisationsExplorer } from "../components/RealisationsExplorer";
import { categories } from "../lib/realisations-categories";
import { BookingButton } from "../components/BookingButton";
import { Contact } from "../components/Contact";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { MobileStickyCta } from "../components/MobileStickyCta";

const description = `Photos de chantiers réalisés par ${site.name} à ${site.city} et dans le Cher : peinture, ratissage, bandes à placo, pose de sol. Avant/après et réalisations par pièce.`;

export const metadata: Metadata = {
  title: "Nos réalisations : chantiers de peinture à Bourges et dans le Cher",
  description,
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
    return (
    <>
      <Header home={false} />
      <main>
        {/* Bandeau titre */}
        <section className="relative overflow-hidden bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] py-12 text-center text-white sm:py-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cta/10" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">
              Nos <span className="text-cta">réalisations</span>
            </h1>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-20 rounded-full bg-cta" />
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
              Salon, cuisine, chambre, couloir, cage d&apos;escalier, locaux professionnels, façade et volets :
              découvrez en images les chantiers de peinture que nous réalisons à {site.address.city},
              Bourges et dans tout le Cher.
            </p>
            <p className="mx-auto mt-2 max-w-2xl text-base text-white/75 sm:text-lg">
              Choisissez une catégorie, faites défiler les photos et cliquez pour les agrandir.
            </p>
            <nav aria-label="Catégories de pièces" className="mt-6">
              <ul className="flex flex-wrap items-center justify-center gap-3">
                {categories.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="inline-block rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-white ring-1 ring-cta/70 backdrop-blur-sm transition-all hover:bg-cta hover:text-ink"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <RealisationsExplorer />
        <BeforeAfter />

        <section className="bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] py-20 text-center text-white">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="font-serif text-3xl font-bold sm:text-5xl">
              Un projet <span className="text-cta">en tête ?</span>
            </h2>
            <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">
              Recevez votre devis gratuit, sans engagement, pour votre prochain chantier de peinture.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BookingButton source="realisations_cta" action="form" variant="primary" withArrow>
                Demander mon devis gratuit
              </BookingButton>
              <BookingButton
                source="realisations_cta"
                action="phone"
                variant="ghost"
                withIcon
                className="!text-white !ring-white/40 hover:!bg-white/10"
              >
                Appeler le {site.phoneDisplay}
              </BookingButton>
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
