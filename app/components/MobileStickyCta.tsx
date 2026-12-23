"use client";

import { useEffect, useState } from "react";
import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import { whatsappHref } from "./WhatsAppButton";
import { OPEN_CHAT_EVENT } from "./ChatWidget";
import { PhoneIcon, RobotIcon, WhatsAppIcon } from "./icons";

const item =
  "flex h-[3.25rem] min-w-[3.6rem] flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-semibold text-ink focus-visible:outline-2 focus-visible:outline-accent";

// Barre du bas, téléphone et tablette : appel, WhatsApp, assistant (accueil) et devis au
// même endroit. Elle s'efface devant le formulaire de devis pour ne rien cacher.
export function MobileStickyCta({ assistant = false }: { assistant?: boolean }) {
  const [surFormulaire, setSurFormulaire] = useState(false);
  const [enHaut, setEnHaut] = useState(true); // tout en haut, les boutons de la page suffisent
  const cachee = surFormulaire || enHaut;

  useEffect(() => {
    const onScroll = () => setEnHaut(window.scrollY < 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const form = document.getElementById("formulaire-devis");
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setSurFormulaire(e.isIntersecting), {
      rootMargin: "-35% 0px -20% 0px",
    });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Me contacter"
      inert={cachee}
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-1 border-t border-line bg-white px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(44,46,48,0.08)] transition-transform duration-200 lg:hidden ${
        cachee ? "translate-y-full" : ""
      }`}
    >
      <a
        href={`tel:${site.phone}`}
        onClick={() => trackEvent("cta_call", { source: "mobile_sticky" })}
        className={item}
      >
        <PhoneIcon className="text-xl" />
        Appeler
      </a>
      {site.whatsappEnabled && site.whatsapp && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_sticky" })}
          className={item}
        >
          <WhatsAppIcon className="text-xl text-[#128c4a]" />
          WhatsApp
        </a>
      )}
      {assistant && (
        <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))} className={item}>
          <RobotIcon className="text-xl" />
          Assistant
        </button>
      )}
      <a
        href="#contact"
        onClick={() => trackEvent("cta_quote", { source: "mobile_sticky" })}
        className="ml-1 flex h-[3.25rem] flex-1 items-center justify-center rounded-full bg-cta px-3 text-base font-bold text-ink"
      >
        Devis gratuit
      </a>
    </nav>
  );
}
