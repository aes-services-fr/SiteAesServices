import { site } from "../lib/site";
import { ContactForm } from "./ContactForm";
import { GoogleRating } from "./GoogleRating";
import { BookingButton } from "./BookingButton";
import { TrackedPhoneLink } from "./TrackedPhoneLink";
import { PhoneIcon, WhatsAppIcon, MailIcon, MapPinIcon, ClockIcon } from "./icons";

const PREFILLED = `Bonjour ${site.name}, je souhaite un devis gratuit pour des travaux de peinture.`;

// Final CTA + contact section (#contact). Holds the quote form and every way
// to reach the painter.
export function Contact() {
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(PREFILLED)}`;

  return (
    <section id="contact" className="scroll-mt-20 bg-gradient-to-b from-sage-soft to-accent-soft py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
            Contactez-nous
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
          <p className="mx-auto mt-4 max-w-xl text-ink-soft">
            Parlez-nous de votre projet : nous revenons vers vous rapidement avec
            un devis gratuit, clair et sans engagement.
          </p>
          <div className="mt-4 flex justify-center">
            <GoogleRating />
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Direct contact methods */}
          <div className="flex flex-col gap-3">
            <TrackedPhoneLink
              source="contact_section"
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-accent/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:ring-accent/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#3a5c32] text-white shadow-md">
                <PhoneIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-ink-soft">Par téléphone</span>
                <span className="block text-base font-bold text-ink">
                  {site.phoneDisplay}
                </span>
              </span>
            </TrackedPhoneLink>

            {site.whatsappEnabled && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-accent/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:ring-accent/40"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: "#25d366" }}
                >
                  <WhatsAppIcon className="text-xl" />
                </span>
                <span>
                  <span className="block text-xs text-ink-soft">Sur WhatsApp</span>
                  <span className="block text-base font-bold text-ink">
                    Message direct
                  </span>
                </span>
              </a>
            )}

            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-accent/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:ring-accent/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#3a5c32] text-white shadow-md">
                <MailIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-ink-soft">Par email</span>
                <span className="block text-base font-bold text-ink">{site.email}</span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-accent/10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#3a5c32] text-white shadow-md">
                <MapPinIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-ink-soft">Secteur</span>
                <span className="block text-base font-bold text-ink">
                  {site.address.city} et alentours de {site.city}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-accent/10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#3a5c32] text-white shadow-md">
                <ClockIcon className="text-xl" />
              </span>
              <span>
                <span className="block text-xs text-ink-soft">Horaires</span>
                <span className="block text-base font-bold text-ink">
                  {site.hours.display}
                </span>
              </span>
            </div>

            <div className="mt-1 sm:hidden">
              <BookingButton
                source="final_cta"
                action="phone"
                withIcon
                className="w-full"
              >
                Appeler maintenant : {site.phoneDisplay}
              </BookingButton>
            </div>
          </div>

          {/* Quote form */}
          <div className="rounded-3xl border-t-4 border-cta bg-white p-6 shadow-2xl shadow-accent/20 sm:p-9">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
