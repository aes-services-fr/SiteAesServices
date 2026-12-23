import type { ReactNode } from "react";
import { site } from "../lib/site";
import { ContactForm, type Travaux } from "./ContactForm";
import { GoogleRating } from "./GoogleRating";
import { TrackedPhoneLink } from "./TrackedPhoneLink";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const PREFILLED = `Bonjour ${site.name}, je souhaite un devis gratuit pour des travaux de peinture.`;

const valeur = "mt-0.5 block break-words text-lg font-bold leading-snug text-ink sm:text-xl";

// Une coordonnée : pastille ronde, libellé, valeur.
function Ligne({ Icone, label, children }: { Icone: (p: { className?: string }) => ReactNode; label: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-4 py-3">
      <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cta text-xl text-noir">
        <Icone />
      </span>
      <span className="min-w-0 text-base text-ink-soft">
        {label}
        <span className={`${valeur} group-hover:underline group-hover:underline-offset-4`}>{children}</span>
      </span>
    </span>
  );
}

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
            Parlez-moi de votre projet : je reviens vers vous rapidement avec un devis gratuit, clair
            et sans engagement.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div id="formulaire-devis" className="rounded-3xl bg-white p-5 sm:rounded-[2rem] sm:p-10">
            <h3 className="mb-6 text-2xl font-bold text-ink">Demandez votre devis gratuit</h3>
            <ContactForm travaux={travaux} />
          </div>

          <div className="fond-vert flex flex-col rounded-3xl p-6 sm:rounded-[2rem] sm:p-10">
            <h3 className="text-2xl font-bold text-ink">Parlons de votre projet</h3>
            <GoogleRating className="mt-2 min-h-11" />
            <div className="mt-3 flex flex-1 flex-col justify-between">
              <TrackedPhoneLink source="contact_section" className="group block">
                <Ligne Icone={PhoneIcon} label="Par téléphone">{site.phoneDisplay}</Ligne>
              </TrackedPhoneLink>
              {site.whatsappEnabled && (
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="group block">
                  <Ligne Icone={WhatsAppIcon} label="Sur WhatsApp">Message direct</Ligne>
                </a>
              )}
              <a href={`mailto:${site.email}`} className="group block">
                <Ligne Icone={MailIcon} label="Par email">{site.email}</Ligne>
              </a>
              <Ligne Icone={MapPinIcon} label="Secteur">
                {site.address.city} et {site.radiusKm}&nbsp;km autour
              </Ligne>
              <Ligne Icone={ClockIcon} label="Horaires">{site.hours.display}</Ligne>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
