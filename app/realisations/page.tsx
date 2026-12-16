import type { Metadata } from "next";
import { site, gallery, galleryCategories } from "../lib/site";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BeforeAfter } from "../components/BeforeAfter";
import { RealisationsExplorer } from "../components/RealisationsExplorer";
import { GoogleRating } from "../components/GoogleRating";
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
  const pieces = galleryCategories.filter((c) => gallery.some((g) => g.category === c)).length;

  return (
    <>
      <Header home={false} />
      <main>
        {/* Bandeau titre */}
        <section className="relative overflow-hidden bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] py-24 text-center text-white sm:py-32">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cta/10" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">
              Nos <span className="text-cta">réalisations</span>
            </h1>
            <span aria-hidden className="mx-auto mt-5 block h-1 w-20 rounded-full bg-cta" />
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">
              Des murs préparés avec soin, des couleurs qui donnent du caractère,
              des finitions nettes : découvrez nos chantiers à {site.address.city}, Bourges
              et dans tout le Cher.
            </p>
            <ul className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <li className="rounded-full bg-white/12 px-5 py-2 text-sm font-semibold ring-1 ring-white/25 backdrop-blur-sm">
                {gallery.length} photos de chantiers
              </li>
              <li className="rounded-full bg-white/12 px-5 py-2 text-sm font-semibold ring-1 ring-white/25 backdrop-blur-sm">
                {pieces} types de pièces
              </li>
              <li className="rounded-full bg-white/12 px-4 py-2 ring-1 ring-white/25 backdrop-blur-sm">
                <GoogleRating variant="dark" />
              </li>
            </ul>
            <div className="mt-9 flex justify-center">
              <BookingButton source="realisations_hero" action="form" variant="primary" withArrow>
                Demander un devis gratuit
              </BookingButton>
            </div>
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
