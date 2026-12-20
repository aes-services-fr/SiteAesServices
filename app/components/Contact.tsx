import { site } from "../lib/site";
import { ContactForm } from "./ContactForm";
import { GoogleRating } from "./GoogleRating";
import { BookingButton } from "./BookingButton";
import { TrackedPhoneLink } from "./TrackedPhoneLink";
import { PhoneIcon, WhatsAppIcon, MailIcon, MapPinIcon, ClockIcon } from "./icons";

const PREFILLED = `Bonjour ${site.name}, je souhaite un devis gratuit pour des travaux de peinture.`;

const row =
  "group flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm transition-all duration-200";
const rowLink = `${row} hover:-translate-y-0.5 hover:bg-white/20 hover:ring-white/40`;
const iconBox =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cta text-ink shadow-md";

// Contact : grand bloc en deux volets (coordonnées sur fond vert, formulaire sur fond blanc).
export function Contact() {
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(PREFILLED)}`;

  return (
    <section id="contact" className="scroll-mt-28 bg-bg py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
            Contactez-nous
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
            Parlez-nous de votre projet : nous revenons vers vous rapidement avec
            un devis gratuit, clair et sans engagement.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-[2rem] shadow-2xl shadow-accent/25 ring-1 ring-accent/15 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Coordonnées */}
          <div className="relative flex flex-col gap-3 overflow-hidden bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] p-6 text-white sm:p-9">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5" />
            <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-cta/10" />

            <h3 className="relative font-serif text-2xl font-bold">Parlons de votre projet</h3>
            <div className="relative mb-2">
              <GoogleRating variant="dark" />
            </div>

            <TrackedPhoneLink source="contact_section" className={`relative ${rowLink}`}>
              <span className={iconBox}>
                <PhoneIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-white/70">Par téléphone</span>
                <span className="block text-lg font-bold">{site.phoneDisplay}</span>
              </span>
            </TrackedPhoneLink>

            {site.whatsappEnabled && (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className={`relative ${rowLink}`}>
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
                  style={{ backgroundColor: "#25d366" }}
                >
                  <WhatsAppIcon className="text-xl" />
                </span>
                <span>
                  <span className="block text-xs text-white/70">Sur WhatsApp</span>
                  <span className="block text-lg font-bold">Message direct</span>
                </span>
              </a>
            )}

            <a href={`mailto:${site.email}`} className={`relative ${rowLink}`}>
              <span className={iconBox}>
                <MailIcon className="text-xl" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-white/70">Par email</span>
                <span className="block break-words text-lg font-bold">{site.email}</span>
              </span>
            </a>

            <div className={`relative ${row}`}>
              <span className={iconBox}>
                <MapPinIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-white/70">Secteur</span>
                <span className="block text-lg font-bold">
                  {site.address.city} et {site.radiusKm} km autour
                </span>
              </span>
            </div>

            <div className={`relative ${row}`}>
              <span className={iconBox}>
                <ClockIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-white/70">Horaires</span>
                <span className="block text-lg font-bold">{site.hours.display}</span>
              </span>
            </div>

            <div className="relative mt-1 sm:hidden">
              <BookingButton source="final_cta" action="phone" withIcon className="w-full">
                Appeler maintenant : {site.phoneDisplay}
              </BookingButton>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-white p-6 sm:p-10">
            <h3 className="mb-6 font-serif text-2xl font-bold text-ink">
              Demandez votre devis gratuit
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
