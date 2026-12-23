import { site } from "../lib/site";
import { Photo } from "./Photo";
import { BookingButton } from "./BookingButton";

const ETAPES = [
  { titre: "Votre demande", texte: "C'est moi qui la lis et qui vous réponds." },
  { titre: "Votre devis", texte: "Je viens voir vos murs, puis je vous remets un devis gratuit et détaillé." },
  { titre: "Votre chantier", texte: "Je protège, je prépare, je peins et je laisse la pièce propre." },
];

// Accueil : ce qui distingue AES SERVICES, juste après les prestations.
export function UnSeulInterlocuteur() {
  return (
    <section id="un-seul-interlocuteur" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <Photo
            src="/images/portrait.jpg"
            sizes="112px"
            ratio={1}
            alt=""
            loading="lazy"
            className="h-20 w-20 shrink-0 rounded-full object-cover object-[50%_25%] ring-4 ring-cta sm:h-28 sm:w-28"
          />
          <h2 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Un seul interlocuteur, <span className="text-accent">du début à la fin</span>
          </h2>
        </div>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          Je m&apos;appelle Sébastien. La personne à qui vous parlez au téléphone est celle qui
          travaille chez vous.
        </p>
        <ol className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-3">
          {ETAPES.map((e, i) => (
            <li key={e.titre} className="flex gap-4 border-t-2 border-sage pt-4 md:flex-col md:gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-serif text-xl font-bold text-ink">{e.titre}</span>
                <span className="mt-1 block text-base text-ink-soft">{e.texte}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <BookingButton source="interlocuteur" action="form" withArrow>
            Demander un devis gratuit
          </BookingButton>
          <BookingButton source="interlocuteur" action="phone" variant="ghost" withIcon>
            Appeler le {site.phoneDisplay}
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
