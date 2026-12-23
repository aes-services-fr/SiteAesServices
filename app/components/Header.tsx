"use client";

import { useEffect, useState } from "react";
import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { BookingButton } from "./BookingButton";
import { Photo } from "./Photo";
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

// `contact` : où mène « Devis gratuit » sur une page sans formulaire.
export function Header({ home = true, contact = "#contact" }: { home?: boolean; contact?: string } = {}) {
  const pre = home ? "" : "/";
  const [open, setOpen] = useState(false);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-50">
    {/* Liseré supérieur : adresse et horaires, toujours visible (fixé en haut avec l'en-tête) */}
    <div className="bg-gradient-to-r from-[#2f4d29] via-accent to-[#2f4d29] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-x-3 whitespace-nowrap px-4 py-1.5 text-[11px] font-medium sm:px-6 sm:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <MapPinIcon className="text-sm text-cta" />
          <span className="hidden sm:inline">{site.address.postalCode}</span> {site.address.city}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="text-sm text-cta" />
          {site.hours.display}
        </span>
      </div>
    </div>
    <header className="bg-white">
      {/* Hauteur fixe : un menu qui rétrécit au défilement décale la page et la fait trembler. */}
      <div className="mx-auto flex h-16 lg:h-[5.5rem] max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href={home ? "#top" : "/"} aria-label={`${site.name}, accueil`} className="flex items-center">
          <Photo
            src="/images/logo.png"
            sizes="170px"
            alt={`${site.name}, travaux de peinture à ${site.city}`}
            className="h-[3.25rem] w-auto lg:h-[4.5rem]"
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
          <BookingButton source="header" action="form" href={contact} withArrow>
            Devis gratuit
          </BookingButton>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <a
          href={`tel:${site.phone}`}
          onClick={() => trackEvent("cta_call", { source: "header_mobile" })}
          aria-label={`Appeler ${site.phoneDisplay}`}
          className="flex h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-ink ring-2 ring-accent"
        >
          <PhoneIcon className="text-base" />
          Appeler
        </a>
        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-ink"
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
              <BookingButton source="mobile_menu" action="form" href={contact} onClick={() => setOpen(false)}>
                Demander un devis gratuit
              </BookingButton>
              <BookingButton source="mobile_menu" action="phone" withIcon variant="ghost">
                Appeler le {site.phoneDisplay}
              </BookingButton>
            </div>
          </nav>
        </div>
      )}
    </header>
    </div>
  );
}
