"use client";

import { useEffect, useState } from "react";
import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { BookingButton } from "./BookingButton";
import { MenuIcon, CloseIcon, PhoneIcon, MapPinIcon, ClockIcon } from "./icons";

const NAV = [
  { href: "#prestations", label: "Prestations" },
  { href: "/realisations/", label: "Réalisations" },
  { href: "/estimation-devis/", label: "Estimer mon devis" },
  { href: "/blog/", label: "Blog" },
  { href: "/faq/", label: "FAQ" },
];

// Les liens « #ancre » mènent à une section de l'accueil ; « /page/ » à une page.
const linkTo = (href: string, pre: string) =>
  href === "#contact" ? href : href.startsWith("/") ? asset(href) : `${pre}${href}`;

export function Header({ home = true }: { home?: boolean } = {}) {
  const pre = home ? "" : "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    {/* Liseré supérieur : adresse, horaires, téléphone (défile avec la page) */}
    <div className="bg-gradient-to-r from-[#2f4d29] via-accent to-[#2f4d29] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-x-6 gap-y-1 px-4 py-1.5 text-[11px] font-medium sm:justify-between sm:px-6 sm:text-xs">
        <span className="hidden items-center gap-1.5 sm:inline-flex">
          <MapPinIcon className="text-sm text-cta" />
          {site.address.street}, {site.address.postalCode} {site.address.city}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="text-sm text-cta" />
          {site.hours.display}
        </span>
        <a
          href={`tel:${site.phone}`}
          onClick={() => trackEvent("cta_call", { source: "topbar" })}
          className="hidden items-center gap-1.5 font-semibold hover:text-cta sm:inline-flex"
        >
          <PhoneIcon className="text-sm text-cta" />
          {site.phoneDisplay}
        </a>
      </div>
    </div>
    <header className="sticky top-0 z-50 bg-white">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "h-[3.65rem]" : "h-[4.25rem]"
        }`}
      >
        <a href={home ? "#top" : "/"} aria-label={`${site.name}, accueil`} className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/logo.png")}
            alt={`${site.name}, travaux de peinture à ${site.city}`}
            className={`w-auto transition-all duration-300 ${scrolled ? "h-8" : "h-9"}`}
          />
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={linkTo(item.href, pre)}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phone}`}
            onClick={() => trackEvent("cta_call", { source: "header" })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            <PhoneIcon className="text-base text-accent" />
            {site.phoneDisplay}
          </a>
          <BookingButton source="header" action="form" withArrow>
            Demander un devis
          </BookingButton>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <a
          href={`tel:${site.phone}`}
          onClick={() => trackEvent("cta_call", { source: "header_mobile" })}
          aria-label={`Appeler ${site.phoneDisplay}`}
          className="flex h-10 items-center gap-1.5 rounded-full bg-cta px-3.5 text-sm font-semibold text-ink"
        >
          <PhoneIcon className="text-base" />
          Appeler
        </a>
        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink"
        >
          {open ? <CloseIcon className="text-2xl" /> : <MenuIcon className="text-2xl" />}
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-bg lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={linkTo(item.href, pre)}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-3 text-base font-medium text-ink"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 py-4">
              <BookingButton
                source="mobile_menu"
                action="phone"
                withIcon
                variant="primary"
              >
                Appeler le {site.phoneDisplay}
              </BookingButton>
              <BookingButton source="mobile_menu" action="form" variant="ghost">
                Demander un devis
              </BookingButton>
            </div>
          </nav>
        </div>
      )}
      {/* Trait fin puis petit liseré blanc avant la bannière */}
      <div aria-hidden className="h-px w-full bg-accent/40" />
      <div aria-hidden className="h-[5px] w-full bg-white" />
    </header>
    </>
  );
}
