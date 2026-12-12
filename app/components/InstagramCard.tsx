"use client";

import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { InstagramIcon } from "./icons";

// Mise en avant du profil Instagram dans la bannière : grande carte sur grand
// écran, petite pastille sur mobile/tablette.
export function InstagramCard({ variant, source }: { variant: "card" | "pill"; source?: string }) {
  const url = site.social.instagram;
  if (!url) return null;
  const handle = "@" + (url.split("/").filter(Boolean).pop() ?? "");
  const onClick = () => trackEvent("instagram_click", { source: source ?? `hero_${variant}` });

  if (variant === "pill") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className="inline-flex items-center gap-3 rounded-full bg-white/95 py-2 pl-2 pr-5 text-ink shadow-lg ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 [text-shadow:none]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/instagram-profile.jpg")}
          alt=""
          className="h-10 w-10 rounded-full object-cover object-center ring-2 ring-accent"
        />
        <span className="leading-tight">
          <span className="block text-sm font-bold">Suivez mes chantiers</span>
          <span className="block text-xs text-ink-soft">{handle} sur Instagram</span>
        </span>
        <InstagramIcon className="text-xl text-accent" />
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group block rounded-[1.75rem] bg-white/95 p-5 text-ink shadow-2xl ring-1 ring-black/5 backdrop-blur transition-transform hover:-translate-y-1 [text-shadow:none]"
    >
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/instagram-profile.jpg")}
          alt="Sébastien, AES SERVICES"
          className="h-16 w-16 rounded-full object-cover object-center ring-[3px] ring-accent ring-offset-2 ring-offset-white"
        />
        <div className="min-w-0 leading-tight">
          <p className="font-serif text-lg font-bold">AES SERVICES</p>
          <p className="truncate text-sm text-ink-soft">{handle}</p>
        </div>
        <InstagramIcon className="ml-auto text-2xl text-accent" />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        Chantiers en direct, avant/après et conseils de peintre : suivez mon travail au quotidien.
      </p>
      <span className="mt-4 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-[color-mix(in_srgb,var(--color-accent)_85%,black)]">
        <InstagramIcon className="text-base" />
        Suivre sur Instagram
        <span aria-hidden>→</span>
      </span>
    </a>
  );
}
