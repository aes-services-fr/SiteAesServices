// Lightweight GA4 helpers. Everything degrades to a no-op until a
// NEXT_PUBLIC GA id is set AND the visitor has given consent, so it is safe to
// call trackEvent() from any CTA today even though analytics is wired in step 6.
import { site } from "./site";

export const CONSENT_KEY = "aes_cookie_consent";
export const GA_ID = site.gaMeasurementId;

const CONSENT_DATE_KEY = "aes_cookie_consent_date";
export const CONSENT_JOURS = 180; // durée conseillée par la CNIL : 6 mois, puis la question est reposée

export type ConsentValue = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    if (v !== "granted" && v !== "denied") return null;
    const date = Number(window.localStorage.getItem(CONSENT_DATE_KEY));
    // Choix fait avant l'ajout de la date : les 6 mois partent d'aujourd'hui.
    if (!date) window.localStorage.setItem(CONSENT_DATE_KEY, String(Date.now()));
    else if (Date.now() - date > CONSENT_JOURS * 86_400_000) return null;
    return v;
  } catch {
    return null;
  }
}

export function setStoredConsent(value: ConsentValue): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
    window.localStorage.setItem(CONSENT_DATE_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

// Coupe la mesure tout de suite et efface ses cookies quand l'accord est retiré.
export function couperMesure(): void {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
  const domaine = window.location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const nom = c.split("=")[0].trim();
    if (!nom.startsWith("_ga")) continue;
    for (const d of ["", `; domain=${domaine}`, `; domain=.${domaine}`]) {
      document.cookie = `${nom}=; path=/; max-age=0${d}`;
    }
  }
}

// Track a CTA / interaction event. `source` distinguishes where the click came
// from (hero, header, mobile_sticky, service_<id>, whatsapp_click, ...).
export function trackEvent(
  action: string,
  params: { source?: string; [key: string]: unknown } = {},
): void {
  if (typeof window === "undefined") return;
  if (!GA_ID) return;
  if (getStoredConsent() !== "granted") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", action, params);
}
