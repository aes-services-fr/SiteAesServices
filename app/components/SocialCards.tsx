"use client";

import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { LinkedInIcon, TikTokIcon } from "./icons";

export type Network = "tiktok" | "linkedin";

const config = {
  tiktok: {
    Icon: TikTokIcon,
    name: "AES SERVICES",
    handle: "@aesservices",
    text: "Mes chantiers en vidéo : avant/après et astuces de peintre, en accéléré.",
    button: "Suivre sur TikTok",
    pillTitle: "Suivez mes chantiers",
    pillSub: "@aesservices sur TikTok",
    label: "Suivre AES SERVICES sur TikTok",
    event: "tiktok_click",
  },
  linkedin: {
    Icon: LinkedInIcon,
    name: "AES SERVICES",
    handle: "Sébastien Joaquim",
    text: "Mes réalisations et l'actualité du métier : retrouvez-moi aussi sur LinkedIn.",
    button: "Voir mon profil LinkedIn",
    pillTitle: "Retrouvez-moi",
    pillSub: "Sébastien Joaquim sur LinkedIn",
    label: "Voir le profil LinkedIn de Sébastien Joaquim",
    event: "linkedin_click",
  },
} as const;

// Même style que la carte Instagram. "card" = grande carte, "pill" = pastille.
export function SocialCard({
  network,
  variant,
  source,
}: {
  network: Network;
  variant: "card" | "pill";
  source?: string;
}) {
  const url = site.social[network];
  if (!url) return null;
  const c = config[network];
  const Icon = c.Icon;
  const onClick = () => trackEvent(c.event, { source: source ?? `hero_${variant}` });

  if (variant === "pill") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={c.label}
        className="inline-flex items-center gap-3 rounded-full bg-white/95 py-2 pl-2 pr-5 text-ink shadow-lg ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 [text-shadow:none]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/instagram-profile.jpg")}
          alt=""
          className="h-10 w-10 rounded-full object-cover object-center ring-2 ring-accent"
        />
        <span className="leading-tight">
          <span className="block text-sm font-bold">{c.pillTitle}</span>
          <span className="block text-xs text-ink-soft">{c.pillSub}</span>
        </span>
        <Icon className="text-xl text-accent" />
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={c.label}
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
          <p className="font-serif text-lg font-bold">{c.name}</p>
          <p className="truncate text-sm text-ink-soft">{c.handle}</p>
        </div>
        <Icon className="ml-auto text-2xl text-accent" />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.text}</p>
      <span className="mt-4 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-[color-mix(in_srgb,var(--color-accent)_85%,black)]">
        <Icon className="text-base" />
        {c.button}
        <span aria-hidden>→</span>
      </span>
    </a>
  );
}

// Pastille ronde (mobile) : photo + petit badge du réseau, comme sur Instagram.
export function SocialBubble({ network, className }: { network: Network; className: string }) {
  const url = site.social[network];
  if (!url) return null;
  const c = config[network];
  const Icon = c.Icon;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.label}
      onClick={() => trackEvent(c.event, { source: "floating" })}
      className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-white p-1 text-ink shadow-lg ring-1 ring-black/10 transition-transform hover:-translate-y-0.5 md:hidden ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/instagram-profile.jpg")}
        alt=""
        className="h-12 w-12 rounded-full object-cover ring-2 ring-accent"
      />
      <span
        aria-hidden
        className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white ring-2 ring-white"
      >
        <Icon className="text-[11px]" />
      </span>
    </a>
  );
}
