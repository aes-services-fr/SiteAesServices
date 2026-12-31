"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";
import { getStoredConsent } from "../lib/analytics";
import { fenetreAutorisee, fermerFenetre, noterInscription } from "../lib/newsletter";
import { ORIGINE_LIGNE, vientDeGoogleAds } from "../lib/origine";
import { site } from "../lib/site";
import { CloseIcon } from "./icons";
import { Photo } from "./Photo";

const SANS_FENETRE = /mentions-legales|politique-de-confidentialite/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Le visiteur écrit, regarde une photo en grand, a le menu ouvert ou remplit le formulaire : on ne le coupe pas.
function occupe(): boolean {
  if (document.activeElement?.matches("input, textarea, select")) return true;
  if (document.body.style.overflow === "hidden" || document.querySelector('[role="dialog"]')) return true;
  const form = document.getElementById("formulaire-devis")?.getBoundingClientRect();
  return Boolean(form && form.top < window.innerHeight * 0.7 && form.bottom > 0);
}

async function envoyer(prenom: string, email: string): Promise<boolean> {
  const origine = vientDeGoogleAds() ? ORIGINE_LIGNE : "";
  const page = window.location.pathname;
  try {
    // Sans en-tête personnalisé, comme le formulaire de devis : Make répond directement.
    const res = await fetch(site.formWebhookUrl, {
      method: "POST",
      keepalive: true,
      signal: AbortSignal.timeout(8000),
      body: new URLSearchParams({ formulaire: "newsletter", prenom, email, page, origine }),
    });
    if (res.ok) return true;
  } catch {}
  // Secours : l'inscription m'arrive par mail.
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: site.formAccessKey,
        subject: `Inscription newsletter (-5 %), ${prenom}`,
        from_name: `${site.name}, site web`,
        name: prenom,
        email,
        message: ["Inscription à la newsletter par la fenêtre du site, avec 5 % de remise.", `Page : ${page}`, origine]
          .filter(Boolean)
          .join("\n"),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Ordinateur : 2 secondes après l'arrivée. Téléphone : après le choix des cookies, dès que la page défile
// (les deux ne tiennent pas à l'écran, et Google peut moins bien classer un site qui cache sa page à l'arrivée).
export function FenetreNewsletter() {
  const [ouverte, setOuverte] = useState(false);

  useEffect(() => {
    if (ouverte || !fenetreAutorisee()) return;
    const debut = Date.now();
    const t = setInterval(() => {
      if (!fenetreAutorisee()) return clearInterval(t);
      const pret = window.matchMedia("(min-width: 48rem)").matches
        ? Date.now() - debut >= 2000
        : window.scrollY > 40 && getStoredConsent() !== null;
      if (pret && !SANS_FENETRE.test(window.location.pathname) && !occupe()) setOuverte(true);
    }, 500);
    return () => clearInterval(t);
  }, [ouverte]);

  return ouverte ? <Fenetre fermer={() => setOuverte(false)} /> : null;
}

type Erreurs = { prenom?: string; email?: string };

function Fenetre({ fermer }: { fermer: () => void }) {
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [etape, setEtape] = useState<"saisie" | "envoi" | "echec" | "merci">("saisie");
  const [prenom, setPrenom] = useState("");
  const [lienDevis, setLienDevis] = useState("/#contact");
  const carte = useRef<HTMLDivElement>(null);
  const inscrit = etape === "merci";

  const quitter = useCallback(() => {
    if (!inscrit) fermerFenetre();
    fermer();
  }, [inscrit, fermer]);

  useEffect(() => {
    if (document.getElementById("contact")) setLienDevis("#contact");
    const avant = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      avant?.focus({ preventScroll: true });
    };
  }, []);

  // À l'ouverture puis à la confirmation, le clavier et les lecteurs d'écran partent de la fenêtre.
  useEffect(() => carte.current?.focus({ preventScroll: true }), [inscrit]);

  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.key === "Escape") quitter();
      if (e.key !== "Tab") return;
      // Le bandeau des cookies reste accessible au clavier par-dessus la fenêtre.
      const f = [
        ...document.querySelectorAll<HTMLElement>(
          "[data-fenetre] :is(a, button, input:not([hidden])), [data-bandeau-cookies] :is(a, button)",
        ),
      ];
      const ici = f.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      f[(ici + (e.shiftKey ? -1 : 1) + f.length + (ici < 0 && e.shiftKey ? 1 : 0)) % f.length]?.focus();
    };
    document.addEventListener("keydown", touche);
    return () => document.removeEventListener("keydown", touche);
  }, [quitter]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // piège à robots
    const p = prenom.trim();
    const email = String(data.get("email") || "").trim();
    const trouvees: Erreurs = {};
    if (!p) trouvees.prenom = "Indiquez votre prénom.";
    if (!EMAIL.test(email)) trouvees.email = "Indiquez une adresse email complète, par exemple nom@exemple.fr.";
    setErreurs(trouvees);
    if (trouvees.prenom || trouvees.email) {
      (form.elements.namedItem(trouvees.prenom ? "prenom" : "email") as HTMLElement).focus();
      return;
    }
    setEtape("envoi");
    if (await envoyer(p, email)) {
      noterInscription();
      setEtape("merci");
    } else setEtape("echec");
  };

  const champ = (nom: keyof Erreurs) => ({
    name: nom,
    className:
      "mt-1 block min-h-12 w-full rounded-xl border border-[#aab3a5] bg-white px-4 py-2 text-lg font-normal text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600",
    "aria-invalid": erreurs[nom] ? true : undefined,
    "aria-describedby": erreurs[nom] ? `nl-erreur-${nom}` : undefined,
  });
  const erreur = (nom: keyof Erreurs) =>
    erreurs[nom] && (
      <span id={`nl-erreur-${nom}`} className="mt-1.5 block text-base font-medium leading-snug text-red-700">
        {erreurs[nom]}
      </span>
    );

  const titre = "text-[2.05rem] font-bold leading-[1.04] tracking-[-0.042em] text-balance md:text-5xl";
  const bouton =
    "flex min-h-[3.35rem] w-full items-center justify-center rounded-full bg-cta px-6 py-3 text-lg font-semibold text-noir transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const refus =
    "mx-auto mt-0.5 block min-h-11 px-4 text-base font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent";

  return (
    <div
      data-fenetre
      onMouseDown={(e) => e.target === e.currentTarget && quitter()}
      className="voile fixed inset-0 z-[55] flex overflow-y-auto overscroll-contain bg-[rgb(30_46_26/0.58)] p-4"
    >
      <div
        ref={carte}
        role="dialog"
        aria-modal="true"
        aria-labelledby="nl-titre"
        tabIndex={-1}
        className="apparait relative m-auto grid w-full max-w-[26rem] shrink-0 overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-[0_24px_80px_rgb(20_34_17/0.35)] outline-none md:max-w-[53rem] md:grid-cols-[21rem_1fr] md:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={quitter}
          aria-label="Fermer"
          className="absolute right-3 top-3 z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl text-ink shadow-[0_2px_12px_rgb(44_46_48/0.18)] hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <CloseIcon />
        </button>
        {/* Petit téléphone : la photo laisse la place au formulaire. */}
        <div className="relative h-[8.5rem] bg-[#7e9959] max-md:[@media(max-height:47rem)]:h-[4.25rem] max-md:[@media(max-height:38rem)]:hidden md:h-auto">
          <Photo
            src="/images/fenetre-newsletter.jpg"
            sizes="(min-width: 768px) 560px, 92vw"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[50%_5%] md:object-center"
          />
        </div>
        <div className="p-[1.35rem] pb-5 max-md:[@media(max-height:38rem)]:pt-7 md:px-[2.6rem] md:pt-[2.6rem] md:pb-6">
          {inscrit ? (
            <>
              <span aria-hidden className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-white">
                ✓
              </span>
              <h2 id="nl-titre" className={titre}>
                Merci {prenom.trim()},<br />
                <span className="text-accent">c&apos;est noté&nbsp;!</span>
              </h2>
              <p className="mt-3 text-base leading-snug text-ink-soft md:mt-4 md:text-lg">
                Vos 5&nbsp;% vous attendent. Demandez votre devis avec la même adresse email, et je déduis la remise.
              </p>
              <a href={lienDevis} onClick={quitter} className={`${bouton} mt-5`}>
                Demander mon devis
              </a>
              <button type="button" onClick={quitter} className={refus}>
                Plus tard
              </button>
            </>
          ) : (
            <>
              <h2 id="nl-titre" className={titre}>
                <span className="relative inline-block whitespace-nowrap text-cta">
                  5&nbsp;% de remise
                  <svg
                    aria-hidden
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-[0.1em] left-0 h-[0.17em] w-full"
                  >
                    <path d="M2 8 Q50 1 100 6 T198 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
                <br />
                <span className="text-accent">sur votre devis</span>
              </h2>
              <p className="mt-3 text-base leading-snug text-ink-soft md:mt-4 md:text-lg">
                Inscrivez-vous à ma newsletter : un mail par mois, avec mes conseils peinture et mes offres.
              </p>
              <form onSubmit={onSubmit} noValidate className="mt-4 grid gap-3">
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden aria-hidden />
                <div className="grid gap-2.5 md:grid-cols-[1fr_1.5fr] md:gap-3">
                  <label className="block text-[0.95rem] font-semibold">
                    Prénom
                    <input
                      {...champ("prenom")}
                      value={prenom}
                      onChange={(e) => setPrenom(e.target.value)}
                      autoComplete="given-name"
                    />
                    {erreur("prenom")}
                  </label>
                  <label className="block text-[0.95rem] font-semibold">
                    Email
                    <input {...champ("email")} type="email" inputMode="email" autoComplete="email" />
                    {erreur("email")}
                  </label>
                </div>
                <button type="submit" disabled={etape === "envoi"} className={bouton}>
                  {etape === "envoi" ? "Envoi…" : <>Recevoir mes 5&nbsp;%</>}
                </button>
                {etape === "echec" && (
                  <p role="alert" className="rounded-2xl bg-red-50 p-3 text-base font-medium leading-snug text-red-700">
                    Votre inscription n&apos;est pas partie. Vérifiez votre connexion et réessayez.
                  </p>
                )}
              </form>
              <button type="button" onClick={quitter} className={refus}>
                Non merci
              </button>
              <p className="text-[0.8125rem] leading-snug text-muted">
                Remise sur le total d&apos;un nouveau devis, une fois par client, non cumulable avec une autre offre.
                Désinscription à tout moment.{" "}
                <a href={asset("/politique-de-confidentialite/")} className="underline underline-offset-[3px] hover:text-ink">
                  Ce que je fais de vos données
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
