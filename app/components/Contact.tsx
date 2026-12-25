import type { ReactNode } from "react";
import { site } from "../lib/site";
import { ContactForm, type Travaux } from "./ContactForm";
import { GoogleRating } from "./GoogleRating";
import { Photo } from "./Photo";
import { TrackedPhoneLink } from "./TrackedPhoneLink";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const PREFILLED = `Bonjour ${site.name}, je souhaite un devis gratuit pour des travaux de peinture.`;

// Ce qui se passe après la demande : délais donnés par le propriétaire, les mêmes que dans les annonces Google.
const SUITE = [
  "Je vous réponds sous 24\u00a0h.",
  "Je viens voir vos travaux sous 3 à 5\u00a0jours maximum.",
  "Vous recevez votre devis au plus tard 24\u00a0h après ma visite.",
];

const RONDS = { orange: "bg-cta text-noir", whatsapp: "bg-[#25d366] text-white" };

// Un moyen de me joindre : toute la ligne se touche.
function Joindre({ Icone, rond, label, valeur }: { Icone: (p: { className?: string }) => ReactNode; rond: keyof typeof RONDS; label: string; valeur: string }) {
  return (
    <span className="flex min-h-20 items-center gap-3.5 px-4 py-3.5 transition-colors group-hover:bg-bg sm:gap-4 sm:px-5">
      <span aria-hidden className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[1.4rem] ${RONDS[rond]}`}>
        <Icone />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base leading-tight text-ink-soft">{label}</span>
        <span className="mt-0.5 block text-[1.0625rem] font-bold leading-snug text-ink [overflow-wrap:anywhere] sm:text-xl">{valeur}</span>
      </span>
      <span aria-hidden className="hidden text-3xl leading-none text-accent transition-transform group-hover:translate-x-1 sm:block">›</span>
    </span>
  );
}

const ligne = "group block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";

// Contact : le formulaire sur une carte blanche, les coordonnées sur une carte verte.
// `travaux` : prestation déjà cochée dans le formulaire (pages prestations).
export function Contact({ travaux }: { travaux?: Travaux } = {}) {
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(PREFILLED)}`;

  return (
    <section id="contact" className="bg-accent-soft px-3 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="px-2 text-center">
          <h2 className="titre text-ink">
            Contactez-<span className="text-accent">moi</span>
          </h2>
          <p className="sous-titre mx-auto mt-5 max-w-3xl text-ink-soft">
            Parlez-moi de votre projet : je vous réponds sous 24&nbsp;h. Le devis est gratuit, clair et
            sans engagement.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div id="formulaire-devis" className="rounded-3xl bg-white p-5 sm:rounded-[2rem] sm:p-10">
            <h3 className="mb-6 text-2xl font-bold text-ink">Demandez votre devis gratuit</h3>
            <ContactForm travaux={travaux} />
            <div className="mt-8 border-t border-line pt-6">
              <h4 className="text-xl font-bold text-ink">Et ensuite&nbsp;?</h4>
              <ol className="mt-4 space-y-3">
                {SUITE.map((texte, i) => (
                  <li key={texte} className="flex items-center gap-3 text-lg leading-snug text-ink">
                    <span
                      aria-hidden
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    <span>{texte}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="fond-vert flex flex-col overflow-hidden rounded-3xl sm:rounded-[2rem]">
            {/* Sur ordinateur, la photo occupe la hauteur restante : les coordonnées restent groupées. */}
            <div className="relative order-1 hidden min-h-56 flex-1 lg:block">
              <Photo
                src="/images/hero-travail.jpg"
                sizes="490px"
                ratio={4 / 3}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
              />
            </div>
            <div className="p-4 pt-7 sm:p-8">
              <div className="px-2 sm:px-0">
                <h3 className="text-2xl font-bold text-ink sm:text-3xl">Parlons de votre projet</h3>
                <GoogleRating className="min-h-11" />
              </div>
              <div className="fond-clair mt-3 divide-y divide-line overflow-hidden rounded-2xl bg-white">
                <TrackedPhoneLink source="contact_section" className={ligne}>
                  <Joindre Icone={PhoneIcon} rond="orange" label="M'appeler" valeur={site.phoneDisplay} />
                </TrackedPhoneLink>
                {site.whatsappEnabled && (
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className={ligne}>
                    <Joindre Icone={WhatsAppIcon} rond="whatsapp" label="WhatsApp" valeur="M'envoyer un message" />
                  </a>
                )}
                <a href={`mailto:${site.email}`} className={ligne}>
                  <Joindre Icone={MailIcon} rond="orange" label="M'écrire un email" valeur={site.email} />
                </a>
              </div>
              <ul className="mt-5 space-y-2.5 px-2 text-lg leading-snug text-ink sm:px-0">
                <li className="flex gap-3">
                  <MapPinIcon aria-hidden className="mt-0.5 shrink-0 text-xl text-cta" />
                  <span>
                    {site.address.city} et {site.radiusKm}&nbsp;km autour
                  </span>
                </li>
                <li className="flex gap-3">
                  <ClockIcon aria-hidden className="mt-0.5 shrink-0 text-xl text-cta" />
                  <span>{site.hours.display}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
