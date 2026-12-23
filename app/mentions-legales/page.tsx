import type { Metadata } from "next";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { PageHero } from "../components/PageHero";
import { Footer } from "../components/Footer";
import { GA_ID } from "../lib/analytics";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${site.name}, ${site.trade}.`,
  robots: { index: false, follow: true },
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="font-semibold text-ink">{label} :</span>{" "}
      <span className="text-ink-soft">{value}</span>
    </p>
  );
}

export default function MentionsLegales() {
  return (
    <>
    <Header home={false} contact="/#contact" />
    <main className="bg-white">
      <PageHero title="Mentions" accent="légales" />
      <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-6 sm:pb-32">
      <section className="mt-14 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Éditeur du site</h2>
        <Field label="Dénomination" value={`${site.legalName}, ${site.name}`} />
        <Field label="Forme juridique" value={site.legal.forme} />
        <Field label="Activité" value={site.trade} />
        <Field
          label="Siège"
          value={`${site.address.postalCode} ${site.address.city}`}
        />
        <Field label="SIREN" value={site.legal.siren} />
        <Field label="SIRET (siège)" value={site.legal.siret} />
        <Field label="N° TVA intracommunautaire" value={site.legal.tva} />
        <Field label="Téléphone" value={site.phoneDisplay} />
        {site.email && !site.email.startsWith("<") && (
          <Field label="Email" value={site.email} />
        )}
        <p className="pt-1 text-base text-muted">
          Directeur de la publication : {site.legalName}.
        </p>
      </section>

      <section className="mt-14 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Hébergement</h2>
        <p className="text-ink-soft">
          Ce site est hébergé par GitHub Pages, GitHub Inc., 88 Colin P. Kelly
          Jr. Street, San Francisco, CA 94107, États-Unis.
        </p>
      </section>

      <section className="mt-14 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Propriété intellectuelle</h2>
        <p className="text-ink-soft">
          L&apos;ensemble des contenus (textes, images, logo) présents sur ce
          site est protégé par le droit d&apos;auteur. Toute reproduction sans
          autorisation est interdite.
        </p>
      </section>

      {GA_ID && (
        <section id="cookies" className="mt-14 scroll-mt-24 space-y-3 text-lg leading-relaxed">
          <h2 className="pb-1 text-3xl font-bold text-ink">Cookies</h2>
          <p className="text-ink-soft">
            Ce site utilise des cookies de mesure d&apos;audience (Google
            Analytics) afin d&apos;analyser la fréquentation et améliorer le
            contenu. Ces cookies ne sont déposés qu&apos;après votre
            consentement explicite via le bandeau prévu à cet effet. Vous pouvez
            modifier ou retirer votre choix à tout moment en cliquant sur «&nbsp;Gérer
            les cookies&nbsp;» en bas de page. Aucun cookie publicitaire
            n&apos;est utilisé.
          </p>
        </section>
      )}
      </div>
    </main>
    <Footer />
    </>
  );
}
