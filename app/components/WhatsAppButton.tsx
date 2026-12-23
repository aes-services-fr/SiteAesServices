"use client";

import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import { WhatsAppIcon } from "./icons";

const PREFILLED = `Bonjour ${site.name}, je souhaite un devis gratuit pour des travaux de peinture.`;

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(PREFILLED)}`;

// Fixed green WhatsApp bubble (ordinateur ; sur téléphone, voir MobileStickyCta), with a pre-filled message.
export function WhatsAppButton() {
  if (!site.whatsappEnabled || !site.whatsapp) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="M'écrire sur WhatsApp"
      onClick={() => trackEvent("whatsapp_click", { source: "whatsapp_float" })}
      className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:flex"
      style={{ backgroundColor: "#25d366" }}
    >
      <WhatsAppIcon className="text-[30px]" />
    </a>
  );
}
