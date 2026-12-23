"use client";

import { useEffect, useState } from "react";
import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { BookingButton } from "./BookingButton";
import { Photo } from "./Photo";
import { MenuIcon, CloseIcon } from "./icons";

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
    <header className="border-b border-ink/[0.06] bg-white">
      {/* Hauteur fixe : un menu qui rétrécit au défilement décale la page et la fait trembler. */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-[4.75rem] sm:px-6">
        <a href={home ? "#top" : "/"} aria-label={`${site.name}, accueil`} className="flex items-center">
          <Photo
            src="/images/logo.png"
            sizes="130px"
            alt={`${site.name}, travaux de peinture à ${site.city}`}
            className="h-12 w-auto lg:h-14"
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

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${site.phone}`}
            onClick={() => trackEvent("cta_call", { source: "header" })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            {site.phoneDisplay}
          </a>
          <BookingButton source="header" action="form" href={contact} className="!px-5 !py-2.5">
            Devis gratuit
          </BookingButton>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <BookingButton source="header_mobile" action="form" href={contact} className="h-11 !px-5 !py-0">
          Devis gratuit
        </BookingButton>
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
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 pb-24 pt-4">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={linkTo(item.href, pre)}
                onClick={() => setOpen(false)}
                className="py-3 text-[1.7rem] font-bold leading-tight tracking-tight text-ink"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-line py-6">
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
