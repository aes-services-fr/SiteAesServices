import type { Metadata } from "next";
import Link from "next/link";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { PageHero } from "../components/PageHero";
import { Footer } from "../components/Footer";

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
  const { assurance, mediateur } = site.legal;
  return (
    <>
    <Header home={false} contact="/#contact" />
    <main className="bg-white">
      <PageHero title="Mentions" accent="légales" />
      <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-6 sm:pb-32">
      <section className="mt-14 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Éditeur du site</h2>
        <Field label="Dénomination" value={`${site.legalName} EI, nom commercial ${site.name}`} />
        <Field label="Forme juridique" value={site.legal.forme} />
        <Field label="Activité" value={site.trade} />
        <Field
          label="Siège"
          value={`${site.address.street}, ${site.address.postalCode} ${site.address.city}`}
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
        <h2 className="pb-1 text-3xl font-bold text-ink">Assurance professionnelle</h2>
        <Field label="Garantie" value={assurance.type} />
        <Field label="Assureur" value={`${assurance.assureur}, ${assurance.adresse}`} />
        {assurance.zone && <Field label="Zone couverte" value={assurance.zone} />}
        <p className="text-ink-soft">Mon attestation est disponible sur simple demande.</p>
      </section>

      {mediateur.nom && (
        <section className="mt-14 space-y-3 text-lg leading-relaxed">
          <h2 className="pb-1 text-3xl font-bold text-ink">Médiation de la consommation</h2>
          <p className="text-ink-soft">
            En cas de litige, écrivez-moi d&apos;abord. Si nous ne trouvons pas de solution, vous pouvez saisir
            gratuitement le médiateur dont je dépends.
          </p>
          <Field label="Médiateur" value={mediateur.nom} />
          <Field label="Adresse" value={mediateur.adresse} />
          <Field label="Site" value={mediateur.site} />
        </section>
      )}

      <section className="mt-14 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Prix et devis</h2>
        <p className="text-ink-soft">
          Les prix affichés sur ce site sont des prix de départ, donnés à titre indicatif. Pour les particuliers, ils
          comprennent la TVA à 10 %, qui s&apos;applique aux logements de plus de deux ans. Dans les autres cas, le taux
          est de 20 %. Seul le devis signé m&apos;engage. Le devis et le déplacement sont gratuits.
        </p>
      </section>

      <section className="mt-14 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Hébergement</h2>
        <p className="text-ink-soft">
          Ce site est hébergé par GitHub Pages, GitHub Inc., 88 Colin P. Kelly
          Jr. Street, San Francisco, CA 94107, États-Unis. Téléphone : +1 877 448 4820.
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

      <section id="donnees-personnelles" className="mt-14 scroll-mt-24 space-y-3 text-lg leading-relaxed">
        <h2 className="pb-1 text-3xl font-bold text-ink">Données personnelles et cookies</h2>
        <p className="text-ink-soft">
          Ce que je fais de vos données, combien de temps je les garde et comment exercer vos droits : tout est dans ma{" "}
          <Link href="/politique-de-confidentialite/" className="font-semibold text-accent underline-offset-4 hover:underline">
            politique de confidentialité
          </Link>
          .
        </p>
      </section>
      </div>
    </main>
    <Footer />
    </>
  );
}
