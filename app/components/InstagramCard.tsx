"use client";

import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import { InstagramIcon } from "./icons";
import { BrandAvatar, brand } from "./SocialCards";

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
        <BrandAvatar network="instagram" size="h-11 w-11" />
        <span className="leading-tight">
          <span className="block text-sm font-bold">Suivez mes chantiers</span>
          <span className="block text-xs text-ink-soft">{handle} sur Instagram</span>
        </span>
        <InstagramIcon className="text-xl" style={{ color: brand.instagram.icon }} />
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
        <BrandAvatar network="instagram" size="h-[4.5rem] w-[4.5rem]" alt="Sébastien, AES SERVICES" />
        <div className="min-w-0 leading-tight">
          <p className="font-serif text-lg font-bold">AES SERVICES</p>
          <p className="truncate text-sm text-ink-soft">{handle}</p>
        </div>
        <InstagramIcon className="ml-auto text-2xl" style={{ color: brand.instagram.icon }} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        Chantiers en direct, avant/après et conseils de peintre : suivez mon travail au quotidien.
      </p>
      <span
        className="mt-4 flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform group-hover:scale-[1.02]"
        style={{ background: brand.instagram.button, boxShadow: brand.instagram.buttonShadow }}
      >
        <InstagramIcon className="text-base" />
        Suivre sur Instagram
        <span aria-hidden>→</span>
      </span>
    </a>
  );
}
