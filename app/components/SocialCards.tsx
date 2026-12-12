"use client";

import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import { LinkedInIcon, TikTokIcon } from "./icons";

type Network = "tiktok" | "linkedin";

const config = {
  tiktok: {
    Icon: TikTokIcon,
    title: "Suivez-moi sur TikTok",
    subtitle: "Chantiers en vidéo",
    short: "TikTok",
    event: "tiktok_click",
  },
  linkedin: {
    Icon: LinkedInIcon,
    title: "Suivez-moi sur LinkedIn",
    subtitle: "Réalisations du métier",
    short: "LinkedIn",
    event: "linkedin_click",
  },
} as const;

// Cartes TikTok / LinkedIn de la bannière, dans le même style que la carte
// Instagram : "card" = ligne compacte (grand écran), "pill" = pastille (mobile).
export function SocialCard({ network, variant }: { network: Network; variant: "card" | "pill" }) {
  const url = site.social[network];
  if (!url) return null;
  const { Icon, title, subtitle, short, event } = config[network];
  const onClick = () => trackEvent(event, { source: `hero_${variant}` });

  if (variant === "pill") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={title}
        className="inline-flex items-center gap-2 rounded-full bg-white/95 py-2.5 pl-4 pr-5 text-sm font-bold text-ink shadow-lg ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 [text-shadow:none]"
      >
        <Icon className="text-lg text-accent" />
        {short}
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group flex items-center gap-4 rounded-[1.75rem] bg-white/95 p-4 text-ink shadow-2xl ring-1 ring-black/5 backdrop-blur transition-transform hover:-translate-y-1 [text-shadow:none]"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-2xl text-white">
        <Icon />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block font-serif text-base font-bold">{title}</span>
        <span className="block truncate text-sm text-ink-soft">{subtitle}</span>
      </span>
      <span aria-hidden className="ml-auto text-lg font-semibold text-accent transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </a>
  );
}
