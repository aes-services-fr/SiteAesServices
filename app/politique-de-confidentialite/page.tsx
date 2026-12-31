import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "../lib/site";
import { Header } from "../components/Header";
import { PageHero } from "../components/PageHero";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Ce que ${site.name} fait de vos données personnelles et comment exercer vos droits.`,
  robots: { index: false, follow: true },
};

function Partie({ id, titre, children }: { id?: string; titre: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-24 space-y-3 text-lg leading-relaxed text-ink-soft">
      <h2 className="pb-1 text-3xl font-bold text-ink">{titre}</h2>
      {children}
    </section>
  );
}

// Pour chaque usage : ce que je reçois, pourquoi j'en ai le droit, combien de temps je le garde.
const USAGES = [
  {
    titre: "Votre demande de devis",
    donnees: "Prénom, nom, téléphone, email, travaux souhaités. Si vous venez d'une annonce Google, la demande le dit.",
    droit: "Vous me demandez un devis : j'ai besoin de ces informations pour vous répondre.",
    duree: "3 ans après notre dernier contact.",
  },
  {
    titre: "Votre appel, votre mail ou votre message WhatsApp",
    donnees: "Vos coordonnées et ce que vous m'écrivez.",
    droit: "Mon intérêt à répondre aux personnes qui me contactent.",
    duree: "3 ans après notre dernier contact.",
  },
  {
    titre: "Votre chantier",
    donnees: "Adresse du chantier, devis, factures et paiements.",
    droit: "Le contrat signé ensemble et mes obligations comptables.",
    duree: "10 ans pour les factures et les pièces comptables, comme la loi le demande.",
  },
  {
    titre: "La newsletter",
    donnees: "Prénom, nom, email, et si vous ouvrez les mails ou cliquez sur leurs liens.",
    droit: "Votre accord, donné en cochant la case, en vous inscrivant dans la fenêtre du site ou en me répondant oui.",
    duree: "Jusqu'à votre désinscription, avec le lien présent dans chaque mail.",
  },
  {
    titre: "La mesure d'audience du site",
    donnees: "Pages vues, type d'appareil et zone approximative, par Google Analytics.",
    droit: "Votre accord, donné dans le bandeau des cookies.",
    duree: "6 mois pour les cookies et pour votre choix.",
  },
];

export default function PolitiqueDeConfidentialite() {
  return (
    <>
      <Header home={false} contact="/#contact" />
      <main className="bg-white">
        <PageHero title="Politique de" accent="confidentialité" />
        <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-6 sm:pb-32">
          <Partie titre="En bref">
            <p>
              Je me sers de vos données pour vous répondre, faire votre devis et suivre votre chantier. Je ne vous envoie
              ma newsletter que si vous l&apos;avez demandée, et vous pouvez me demander d&apos;effacer vos données.
            </p>
            <p>
              Responsable de vos données : {site.legalName} EI, {site.name}, {site.address.street},{" "}
              {site.address.postalCode} {site.address.city}. Email&nbsp;: {site.email}.{" "}
              <span className="whitespace-nowrap">Téléphone&nbsp;: {site.phoneDisplay}.</span>
            </p>
          </Partie>

          <Partie titre="Ce que je reçois, et pourquoi">
            <div className="grid gap-4 pt-1">
              {USAGES.map((u) => (
                <div key={u.titre} className="rounded-2xl bg-bg p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-ink">{u.titre}</h3>
                  <dl className="mt-3 grid gap-x-4 gap-y-2 text-base leading-snug sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold text-ink">Vos données</dt>
                    <dd>{u.donnees}</dd>
                    <dt className="font-semibold text-ink">Ce qui m&apos;y autorise</dt>
                    <dd>{u.droit}</dd>
                    <dt className="font-semibold text-ink">Durée</dt>
                    <dd>{u.duree}</dd>
                  </dl>
                </div>
              ))}
            </div>
            <p>
              Dans le formulaire, les champs marqués d&apos;un * sont nécessaires pour vous répondre. Le reste est
              facultatif.
            </p>
          </Partie>

          <Partie titre="Qui peut les voir">
            <p>Moi, et les services qui me servent à travailler, chacun pour sa partie :</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Make, et Web3Forms en secours, pour recevoir le formulaire ;</li>
              <li>Google, pour le suivi des demandes et la mesure d&apos;audience ;</li>
              <li>OVH, pour mes mails ;</li>
              <li>Indy, pour les devis et les factures ;</li>
              <li>Brevo, pour la newsletter ;</li>
              <li>WhatsApp, si vous choisissez de m&apos;écrire par ce moyen ;</li>
              <li>GitHub, qui héberge le site, et OpenStreetMap, qui fournit la carte : ils reçoivent votre adresse IP.</li>
            </ul>
            <p>
              Certains de ces services sont américains ou peuvent traiter des données hors de l&apos;Union européenne. Ils
              s&apos;appuient alors sur les garanties prévues par le règlement européen, décrites dans leurs propres
              politiques.
            </p>
          </Partie>

          <Partie id="cookies" titre="Cookies">
            <p>
              Le site utilise Google Analytics pour compter les visites, seulement si vous acceptez. Refuser ne change rien
              à votre navigation, et aucun cookie publicitaire n&apos;est utilisé.
            </p>
            <p>
              Votre choix est gardé 6 mois, puis je vous repose la question. Vous pouvez le changer à tout moment avec
              «&nbsp;Gérer les cookies&nbsp;», en bas de chaque page : la mesure s&apos;arrête aussitôt et ses cookies sont
              effacés.
            </p>
            <p>
              Le site garde aussi dans votre navigateur, le temps de la visite, votre estimation et l&apos;offre choisie.
              Ces informations ne servent qu&apos;à remplir le formulaire.
            </p>
            <p>
              Si vous fermez la fenêtre d&apos;inscription à la newsletter, il s&apos;en souvient 30 jours pour ne pas vous la
              remontrer. Si vous vous inscrivez, il garde la date d&apos;inscription, pour rappeler votre remise dans la
              demande de devis.
            </p>
          </Partie>

          <Partie titre="Vos droits">
            <p>
              Vous pouvez demander à consulter, corriger, effacer ou récupérer vos données, en limiter l&apos;usage ou vous y
              opposer. Vous pouvez aussi retirer votre accord à tout moment, et refuser toute offre commerciale sans vous
              justifier.
            </p>
            <p>
              Écrivez-moi à {site.email} : je vous réponds sous un mois au plus tard. Si ma réponse ne vous convient pas,
              vous pouvez vous adresser à la CNIL, sur cnil.fr.
            </p>
            <p className="text-base">Dernière mise à jour : 30 décembre 2026.</p>
          </Partie>
        </div>
      </main>
      <Footer />
    </>
  );
}
