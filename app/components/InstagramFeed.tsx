"use client";

import { useEffect } from "react";
import { site, gallery } from "../lib/site";
import { Photo } from "./Photo";
import { trackEvent } from "../lib/analytics";
import { brand } from "../lib/brand";
import { InstagramIcon } from "./icons";
import { BrandAvatar } from "./SocialCards";

// Section Instagram de l'accueil : vitrine du compte, aux couleurs d'Instagram
// mais dans le thème du site. Si un flux Behold est renseigné (site.instagramFeed),
// les vraies publications s'affichent ; sinon, une sélection de photos de chantier.
const TILES = [
  "r42",
  "chambre-bleue-lit-arche",
  "escalier-terracotta-montee",
  "r37",
  "vierzon-couloir-mur-plafond",
  "volets-trouy-18",
];

const HANDLE = "@aesservices____";

function Live({ id }: { id: string }) {
  useEffect(() => {
    if (document.querySelector("script[data-behold]")) return;
    const s = document.createElement("script");
    s.type = "module";
    s.src = "https://w.behold.so/widget.js";
    s.setAttribute("data-behold", "1");
    document.head.appendChild(s);
  }, []);
  return (
    <div
      className="mt-10"
      dangerouslySetInnerHTML={{ __html: `<behold-widget feed-id="${id}"></behold-widget>` }}
    />
  );
}

export function InstagramFeed() {
  const url = site.social.instagram;
  if (!url) return null;
  const tiles = TILES.map((k) => gallery.find((g) => g.src.includes(k))).filter(
    (g): g is NonNullable<typeof g> => Boolean(g),
  );
  const click = (where: string) => trackEvent("instagram_click", { source: `feed_${where}` });

  return (
    <section id="instagram" className="relative overflow-hidden bg-sage-soft py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: brand.instagram.ring }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cta/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
            Mes chantiers sur <span className="text-accent">Instagram</span>
          </h2>
          <span aria-hidden className="mx-auto mt-4 block h-1 w-16 rounded-full bg-cta" />
          <p className="mx-auto mt-4 max-w-xl text-ink-soft">
            Avant/après, chantiers en cours et finitions : retrouvez mon travail au quotidien.
          </p>
        </div>

        <div className="mx-auto max-w-4xl rounded-[2.1rem] bg-gradient-to-br from-cta via-[#ffe08f] to-cta p-[3px] shadow-[0_20px_60px_-15px_rgba(245,167,33,0.6)]">
        <div className="rounded-[2rem] bg-white p-5 sm:p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <BrandAvatar network="instagram" size="h-24 w-24 sm:h-28 sm:w-28" alt="AES SERVICES sur Instagram" />
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-2 font-serif text-xl font-bold text-ink sm:text-2xl">
                <InstagramIcon style={{ color: brand.instagram.icon }} className="text-2xl" />
                AES SERVICES
              </p>
              <p className="mt-0.5 text-sm font-semibold text-accent">{HANDLE}</p>
              <p className="mt-2 text-sm text-ink-soft">
                Travaux de peinture à Bourges et 30 km autour : mes réalisations, jour après jour.
              </p>
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => click("header")}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
              style={{ background: brand.instagram.button, boxShadow: brand.instagram.buttonShadow }}
            >
              <InstagramIcon className="text-lg" /> Suivre sur Instagram
            </a>
          </div>

          {site.instagramFeed.beholdId ? (
            <Live id={site.instagramFeed.beholdId} />
          ) : (
            <ul className="mt-7 grid grid-cols-3 gap-1.5 sm:gap-3">
              {tiles.map((g) => (
                <li key={g.src}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => click("photo")}
                    aria-label={`Voir sur Instagram : ${g.alt}`}
                    className="group relative block aspect-square overflow-hidden rounded-xl bg-ink"
                  >
                    <Photo
                      src={g.src}
                      sizes="(min-width: 896px) 270px, 30vw"
                      ratio={1}
                      alt={g.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center bg-ink/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <InstagramIcon className="text-4xl text-white" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 text-center">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => click("footer")}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-accent/30 transition-transform hover:scale-105"
            >
              Voir toutes mes publications →
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
