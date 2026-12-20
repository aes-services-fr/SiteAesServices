import Link from "next/link";
import { site } from "../lib/site";
import { localPages } from "../lib/pages-locales";
import { asset } from "../lib/asset";
import { PhoneIcon, MailIcon, MapPinIcon, InstagramIcon, FacebookIcon, TikTokIcon, LinkedInIcon } from "./icons";
import { brand } from "../lib/brand";
import { ManageCookiesButton } from "./Analytics";
import { TrackedPhoneLink } from "./TrackedPhoneLink";

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon, bg: brand.instagram.button, shadow: "none" },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon, bg: "#1877f2", shadow: "none" },
  { label: "TikTok", href: site.social.tiktok, Icon: TikTokIcon, bg: brand.tiktok.button, shadow: "-2px -2px 0 #25f4ee, 2px 2px 0 #fe2c55" },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon, bg: brand.linkedin.button, shadow: "none" },
];

export function Footer() {
  const year = "2026"; // build-time constant (export statique)

  return (
    <footer className="border-t-4 border-cta bg-sage-soft text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        {/* Brand */}
        <div className="md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/logo.png")}
            alt={`${site.name}, travaux de peinture`}
            className="h-20 w-auto"
          />
          <p className="mt-3 max-w-sm text-sm text-ink-soft">
            Peinture intérieure et ratissage, pose de bandes à placo, pose de sol et projet déco
            complet. Un travail propre, des délais tenus et un devis gratuit sans engagement.
          </p>

          <div className="mt-5 flex flex-col gap-2 text-sm">
            <TrackedPhoneLink source="footer" className="flex items-center gap-2 text-ink hover:text-accent">
              <PhoneIcon className="text-base text-cta" /> {site.phoneDisplay}
            </TrackedPhoneLink>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-ink hover:text-accent">
              <MailIcon className="text-base text-cta" /> {site.email}
            </a>
            <span className="flex items-center gap-2 text-ink-soft">
              <MapPinIcon className="text-base text-cta" />
              {site.address.city} ({site.address.postalCode.slice(0, 2)})
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {socials.map(
              (n) =>
                n.href && (
                  <a
                    key={n.label}
                    href={n.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={n.label}
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-105"
                    style={{ background: n.bg, boxShadow: n.shadow }}
                  >
                    <n.Icon className="text-base" />
                    {n.label}
                  </a>
                ),
            )}
          </div>
        </div>

        {/* Areas */}
        <div>
          <h3 className="font-serif text-sm font-bold uppercase tracking-wide text-accent">
            Secteur
          </h3>
          <p className="mt-4 text-sm text-ink-soft">
            {site.areas.slice(0, 10).join(", ")} et alentours.
          </p>

          <h3 className="mt-6 font-serif text-sm font-bold uppercase tracking-wide text-accent">
            Prestations
          </h3>
          <ul className="mt-4 space-y-1.5 text-sm">
            {localPages.map((lp) => (
              <li key={lp.slug}>
                <Link href={`/${lp.slug}/`} className="text-ink-soft hover:text-accent">
                  {lp.title}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-6 font-serif text-sm font-bold uppercase tracking-wide text-accent">
            Blog
          </h3>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>
              <Link href="/blog/" className="text-ink-soft hover:text-accent">
                Conseils et actualités de chantiers
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>
            © {year} {site.name}. Tous droits réservés.
          </span>
          <div className="flex items-center gap-4">
            <Link href="/mentions-legales/" className="hover:text-accent">
              Mentions légales
            </Link>
            <ManageCookiesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
