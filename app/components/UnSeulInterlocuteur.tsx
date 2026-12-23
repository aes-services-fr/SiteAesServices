import { site } from "../lib/site";
import { BookingButton } from "./BookingButton";

const ETAPES = [
  { titre: "Votre demande", texte: "C'est moi qui la lis et qui vous réponds." },
  { titre: "Votre devis", texte: "Je viens voir vos murs, puis je vous remets un devis gratuit et détaillé." },
  { titre: "Votre chantier", texte: "Je protège, je prépare, je peins et je laisse la pièce propre." },
];

// Accueil : ce qui distingue AES SERVICES.
export function UnSeulInterlocuteur() {
  return (
    <section id="un-seul-interlocuteur" className="fond-vert px-5 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="titre text-ink">
            Un seul interlocuteur, <span className="text-accent">du début à la fin</span>
          </h2>
          <p className="sous-titre mx-auto mt-6 max-w-3xl text-ink-soft">
            Je m&apos;appelle Sébastien. La personne à qui vous parlez au téléphone est celle qui
            travaille chez vous.
          </p>
        </div>
        <ol className="mt-12 grid gap-10 sm:mt-20 md:grid-cols-3 md:gap-12">
          {ETAPES.map((e, i) => (
            <li key={e.titre} className="flex gap-5 md:block">
              <span aria-hidden className="w-10 shrink-0 text-6xl font-bold leading-none tracking-tight text-sage md:block md:w-auto md:text-8xl">
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl font-bold text-ink md:mt-5">{e.titre}</h3>
                <p className="mt-2 text-lg leading-snug text-ink-soft">{e.texte}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col items-center justify-center gap-2 sm:mt-16 sm:flex-row sm:gap-5">
          <BookingButton source="interlocuteur" action="form" className="!py-4 !text-lg sm:!px-8">
            Demander un devis gratuit
          </BookingButton>
          <BookingButton source="interlocuteur" action="phone" variant="link" className="!text-lg">
            Appeler le {site.phoneDisplay}&nbsp;›
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
