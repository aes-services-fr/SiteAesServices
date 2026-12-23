"use client";

import { useEffect } from "react";
import { site, gallery } from "../lib/site";
import { Photo } from "./Photo";
import { trackEvent } from "../lib/analytics";
import { brand } from "../lib/brand";
import { InstagramIcon } from "./icons";

// Section Instagram de l'accueil. Si un flux Behold est renseigné (site.instagramFeed),
// les vraies publications s'affichent ; sinon, une sélection de photos de chantier.
// La première est la grande photo du milieu.
const TILES = [
  "r42",
  "chambre-bleue-lit-arche",
  "volets-trouy-18",
  "escalier-terracotta-montee",
  "vierzon-couloir-mur-plafond",
];

const HANDLE = "@aesservices____";

// Dégradé d'Instagram, sans les tons clairs : le texte reste lisible sur blanc.
const TEXTE_INSTAGRAM = "linear-gradient(90deg,#c13584 0%,#a12d96 45%,#5b51d8 100%)";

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
    <section id="instagram" className="fond-vert px-5 py-20 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <Photo
          src="/images/instagram-profile.jpg"
          sizes="96px"
          ratio={1}
          alt=""
          loading="lazy"
          className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-cta ring-offset-4 ring-offset-foret"
        />
        <h2 className="titre mt-8 text-ink">
          Mes chantiers sur <span className="text-accent">Instagram</span>
        </h2>
        <p className="sous-titre mx-auto mt-6 max-w-3xl text-ink-soft">
          Avant/après, chantiers en cours et finitions&nbsp;: retrouvez mon travail au quotidien.
        </p>

        {site.instagramFeed.beholdId ? (
          <Live id={site.instagramFeed.beholdId} />
        ) : (
          <ul className="mt-10 grid grid-flow-row-dense grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-4 sm:gap-4">
            {tiles.map((g, i) => (
              <li key={g.src} className={i === 0 ? "col-span-2 sm:col-start-2 sm:row-span-2 sm:row-start-1" : i < 3 ? "sm:col-start-1" : "sm:col-start-4"}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => click("photo")}
                  aria-label={`Voir sur Instagram : ${g.alt}`}
                  className="group relative block aspect-square overflow-hidden rounded-2xl bg-bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:rounded-3xl"
                >
                  <Photo
                    src={g.src}
                    sizes={i === 0 ? "(min-width: 1152px) 568px, (min-width: 640px) 47vw, 92vw" : "(min-width: 1152px) 276px, (min-width: 640px) 23vw, 45vw"}
                    ratio={1}
                    alt={g.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-foret sm:bottom-3 sm:left-3">
                    {g.category}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => click("footer")}
          className="group mt-10 inline-flex min-h-16 items-center gap-3 rounded-full bg-white py-2 pl-2 pr-6 text-lg font-bold text-noir focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:pr-8 sm:text-xl"
        >
          <span
            aria-hidden
            className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full text-3xl text-white transition-transform duration-300 group-hover:scale-105"
            style={{ background: brand.instagram.button }}
          >
            <InstagramIcon />
          </span>
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: TEXTE_INSTAGRAM }}>
            Suivre {HANDLE}
          </span>
        </a>
      </div>
    </section>
  );
}
