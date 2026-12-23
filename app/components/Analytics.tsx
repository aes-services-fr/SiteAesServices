"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CONSENT_KEY,
  GA_ID,
  getStoredConsent,
  setStoredConsent,
  type ConsentValue,
} from "../lib/analytics";

// Loads gtag.js once, after consent is granted.
function loadGtag() {
  if (!GA_ID) return;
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
  window.gtag("config", GA_ID, { anonymize_ip: true });
}

// Custom event other components can dispatch to reopen the cookie banner.
const REOPEN_EVENT = "aes:open-cookie-banner";

export function Analytics() {
  const [consent, setConsent] = useState<ConsentValue | null>(null);
  const [visible, setVisible] = useState(false);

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

  const choose = useCallback((value: ConsentValue) => {
    setStoredConsent(value);
    setConsent(value);
    setVisible(false);
    if (value === "granted") loadGtag();
  }, []);

  // No GA id configured → analytics is disabled entirely, render nothing.
  if (!GA_ID) return null;
  if (!visible) return null;

  return (
    <div className="fixed inset-x-2 bottom-2 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-3 shadow-xl sm:inset-x-auto sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 sm:p-4 max-lg:bottom-[calc(5rem+env(safe-area-inset-bottom))]">
      <p className="text-xs text-ink sm:text-sm">
        Cookies de mesure d&apos;audience (Google Analytics) pour améliorer le
        site.{" "}
        <Link
          href="/mentions-legales/#cookies"
          className="text-muted underline underline-offset-2"
        >
          En savoir plus
        </Link>
      </p>
      <div className="mt-2 flex gap-2 sm:justify-end">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="flex-1 rounded-full px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line hover:bg-bg-soft sm:flex-none sm:px-5"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="flex-1 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-[color-mix(in_srgb,var(--color-accent)_88%,black)] sm:flex-none sm:px-5"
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
