"use client";

import { site } from "../lib/site";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { LinkedInIcon, TikTokIcon } from "./icons";

export type Network = "tiktok" | "linkedin";

// Couleurs de marque : on reconnaît le réseau au premier coup d'œil.
export const brand = {
  instagram: {
    ring: "linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 55%,#962fbf 80%,#4f5bd5 100%)",
    button: "linear-gradient(45deg,#f58529 0%,#dd2a7b 50%,#8134af 80%,#515bd4 100%)",
    buttonShadow: "0 6px 16px -4px rgba(221,42,123,.55)",
    icon: "#d62976",
  },
  tiktok: {
    ring: "linear-gradient(135deg,#25f4ee 0%,#fe2c55 100%)",
    button: "#010101",
    buttonShadow: "-3px -3px 0 #25f4ee, 3px 3px 0 #fe2c55",
    icon: "#010101",
  },
  linkedin: {
    ring: "#0a66c2",
    button: "#0a66c2",
    buttonShadow: "0 6px 16px -4px rgba(10,102,194,.55)",
    icon: "#0a66c2",
  },
} as const;

// Photo de profil (la même partout) entourée de l'anneau aux couleurs du réseau.
export function BrandAvatar({
  network,
  size,
  alt = "",
}: {
  network: "instagram" | "tiktok" | "linkedin";
  size: string;
  alt?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full p-[3px] ${size}`}
      style={{ background: brand[network].ring }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/instagram-profile.jpg")}
        alt={alt}
        className="h-full w-full rounded-full object-cover object-center ring-2 ring-white"
      />
    </span>
  );
}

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
        <BrandAvatar network={network} size="h-11 w-11" />
        <span className="leading-tight">
          <span className="block text-sm font-bold">{c.pillTitle}</span>
          <span className="block text-xs text-ink-soft">{c.pillSub}</span>
        </span>
        <Icon className="text-xl" style={{ color: brand[network].icon }} />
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
        <BrandAvatar network={network} size="h-[4.5rem] w-[4.5rem]" alt="Sébastien, AES SERVICES" />
        <div className="min-w-0 leading-tight">
          <p className="font-serif text-lg font-bold">{c.name}</p>
          <p className="truncate text-sm text-ink-soft">{c.handle}</p>
        </div>
        <Icon className="ml-auto text-2xl" style={{ color: brand[network].icon }} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.text}</p>
      <span
        className="mt-4 flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform group-hover:scale-[1.02]"
        style={{ background: brand[network].button, boxShadow: brand[network].buttonShadow }}
      >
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
      <BrandAvatar network={network} size="h-12 w-12" />
      <span
        aria-hidden
        className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full text-white ring-2 ring-white"
        style={{ background: brand[network].button === "#010101" ? "#010101" : brand[network].button }}
      >
        <Icon className="text-[11px]" />
      </span>
    </a>
  );
}
