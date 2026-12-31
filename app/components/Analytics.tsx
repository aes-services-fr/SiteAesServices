"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CONSENT_KEY,
  CONSENT_JOURS,
  GA_ID,
  couperMesure,
  getStoredConsent,
  setStoredConsent,
  type ConsentValue,
} from "../lib/analytics";

// Loads gtag.js once, after consent is granted.
function loadGtag() {
  if (!GA_ID) return;
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById("ga-src")) return;
  const s = document.createElement("script");
  s.id = "ga-src";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true, cookie_expires: CONSENT_JOURS * 86_400 });
}

// Custom event other components can dispatch to reopen the cookie banner.
const REOPEN_EVENT = "aes:open-cookie-banner";

export function Analytics() {
  const [consent, setConsent] = useState<ConsentValue | null>(null);
  const [visible, setVisible] = useState(false);
  const [enHaut, setEnHaut] = useState(true); // tout en haut, la barre du téléphone est masquée

  useEffect(() => {
    if (!GA_ID) return;
    const stored = getStoredConsent();
    setConsent(stored);
    if (stored === "granted") loadGtag();
    if (stored === null) setVisible(true);

    const onReopen = () => setVisible(true);
    window.addEventListener(REOPEN_EVENT, onReopen);
    return () => window.removeEventListener(REOPEN_EVENT, onReopen);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onScroll = () => setEnHaut(window.scrollY < 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [visible]);

  const choose = useCallback((value: ConsentValue) => {
    setStoredConsent(value);
    setConsent(value);
    setVisible(false);
    if (value === "granted") loadGtag();
    else couperMesure();
  }, []);

  // No GA id configured → analytics is disabled entirely, render nothing.
  if (!GA_ID) return null;
  if (!visible) return null;

  return (
    <div
      data-bandeau-cookies
      className={`fixed inset-x-2 bottom-2 z-[56] mx-auto max-w-xl rounded-3xl bg-white p-4 shadow-[0_8px_40px_rgba(44,46,48,0.16)] sm:inset-x-auto sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 sm:p-6 ${
        enHaut ? "" : "max-lg:bottom-[calc(5rem+env(safe-area-inset-bottom))]"
      }`}
    >
      <p className="text-base leading-snug text-ink">
        Cookies de mesure d&apos;audience (Google Analytics).{" "}
        <Link
          href="/politique-de-confidentialite/#cookies"
          className="font-semibold text-accent underline-offset-4 hover:underline"
        >
          En savoir plus
        </Link>
      </p>
      <div className="mt-3 flex gap-2 sm:mt-4 sm:justify-end">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-12 flex-1 rounded-full bg-bg px-4 text-base font-semibold text-ink hover:bg-accent-soft sm:flex-none sm:px-5"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-12 flex-1 rounded-full bg-accent px-4 text-base font-semibold text-white hover:bg-[color-mix(in_srgb,var(--color-accent)_88%,black)] sm:flex-none sm:px-5"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}

// Footer link to re-open the consent banner. Renders nothing without GA.
export function ManageCookiesButton() {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}
      className="hover:text-accent"
    >
      Gérer les cookies
    </button>
  );
}

export { CONSENT_KEY };
