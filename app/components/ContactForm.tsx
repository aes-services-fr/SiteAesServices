"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../lib/site";
import { Photo } from "./Photo";
import { asset } from "../lib/asset";
import { trackEvent } from "../lib/analytics";
import { ORIGINE_LIGNE, vientDeGoogleAds } from "../lib/origine";
import { NEWSLETTER_EVENT, demandeEnvoyee, remiseNewsletter } from "../lib/newsletter";
import { OFFRE_EVENT, OFFRE_ID, OFFRE_LABEL, hasOffre, setOffre } from "../lib/offre";

type Status = "idle" | "loading" | "success" | "error";

// Travaux à cocher : le client n'a plus à tout écrire.
const TRAVAUX = ["Peinture", "Ratissage", "Bandes à placo", "Pose de sol", "Projet déco", "Extérieur"] as const;
export type Travaux = (typeof TRAVAUX)[number];

// Ajoutée au message quand le client coche la case : elle arrive avec sa demande, dans le mail et dans
// le tableau des prospects. La date de la demande sert de preuve de son accord.
const NEWSLETTER_LIGNE = "Newsletter : OUI, le client a coché la case d'inscription";

// Un message par champ : dit quoi corriger, affiché juste sous le champ concerné.
const FIELDS = ["firstname", "lastname", "phone", "email", "message"] as const;
type FieldName = (typeof FIELDS)[number];
type Errors = Partial<Record<FieldName | "travaux", string>>;

function check(name: FieldName, value: string): string | undefined {
  const v = value.trim();
  switch (name) {
    case "firstname":
      return v ? undefined : "Indiquez votre prénom.";
    case "lastname":
      return v ? undefined : "Indiquez votre nom.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? undefined
        : "Indiquez une adresse email complète, par exemple nom@exemple.fr.";
    case "phone":
      return v.replace(/\D/g, "").length >= 10
        ? undefined
        : "Indiquez un numéro de téléphone complet, par exemple 06 12 34 56 78.";
    case "message":
      return undefined; // facultatif dès que des travaux sont cochés, voir onSubmit
  }
}

// Quote form. If a Web3Forms access key is configured, submissions are sent
// straight to the painter's inbox via fetch (no mail app needed). Otherwise it
// falls back to a mailto: link, both work on a static export.
export function ContactForm({ travaux: coche }: { travaux?: Travaux } = {}) {
  const [travaux, setTravaux] = useState<Travaux[]>(coche ? [coche] : []);
  const travauxRef = useRef<HTMLFieldSetElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [offre, setOffreState] = useState(false);
  const [remise, setRemise] = useState<string | null>(null); // date d'inscription par la fenêtre, si les 5 % restent à utiliser
  const [errors, setErrors] = useState<Errors>({});
  const [inscrit, setInscrit] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // Amène la confirmation sous les yeux du visiteur : le formulaire qu'elle remplace est plus haut.
  useEffect(() => {
    if (status === "success") doneRef.current?.focus();
  }, [status]);

  // Offre de fin d'année : activée par le clic sur le bouton du bandeau de l'offre.
  useEffect(() => {
    // hasOffre() répond non dès que l'offre est terminée : la mention s'efface alors toute seule.
    const sync = () => setOffreState(hasOffre());
    sync();
    window.addEventListener(OFFRE_EVENT, sync);
    const t = setInterval(sync, 30_000);
    return () => {
      window.removeEventListener(OFFRE_EVENT, sync);
      clearInterval(t);
    };
  }, []);

  // Remise de 5 % gagnée en s'inscrivant à la newsletter par la fenêtre.
  useEffect(() => {
    const sync = () => setRemise(remiseNewsletter());
    sync();
    window.addEventListener(NEWSLETTER_EVENT, sync);
    return () => window.removeEventListener(NEWSLETTER_EVENT, sync);
  }, []);

  // Pré-remplit le message avec l'estimation faite sur /estimation-devis/.
  useEffect(() => {
    const fill = () => {
      try {
        const txt = sessionStorage.getItem("aes_estimation");
        const area = formRef.current?.elements.namedItem("message") as HTMLTextAreaElement | null;
        if (txt && area) {
          area.value = txt;
          setErrors((prev) => ({ ...prev, travaux: undefined }));
        }
      } catch {}
    };
    window.addEventListener("aes-estimation", fill);
    return () => window.removeEventListener("aes-estimation", fill);
  }, []);
  const useApi = Boolean(site.formAccessKey);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const data = new FormData(form);

    const found: Errors = {};
    for (const name of FIELDS) {
      const problem = check(name, String(data.get(name) || ""));
      if (problem) found[name] = problem;
    }
    const precisions = String(data.get("message") || "").trim();
    if (!travaux.length && !precisions) {
      found.travaux = "Touchez au moins un type de travaux, ou décrivez votre projet plus bas.";
    }
    setErrors(found);
    if (found.travaux) {
      e.preventDefault();
      travauxRef.current?.querySelector("button")?.focus();
      return;
    }
    const first = FIELDS.find((name) => found[name]);
    if (first) {
      e.preventDefault();
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const firstname = String(data.get("firstname") || "").trim();
    const lastname = String(data.get("lastname") || "").trim();
    const name = `${firstname} ${lastname}`.trim();
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const newsletter = data.get("newsletter") === "oui";
    const rawMessage = [
      travaux.length ? `Travaux : ${travaux.join(", ")}` : "",
      precisions,
      vientDeGoogleAds() ? ORIGINE_LIGNE : "",
      newsletter ? NEWSLETTER_LIGNE : "",
      remise && !offre ? `REMISE NEWSLETTER -5 % : inscrit par la fenêtre du site le ${remise}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const message = offre ? `[${OFFRE_LABEL}, via le bouton de l'offre]\n${rawMessage}` : rawMessage;
    const subjectTag = offre ? "[OFFRE -10 %] " : "";

    // Pas d'en-tête personnalisé : le navigateur exigerait une autorisation préalable de Make.
    // Sans réponse en 8 secondes, la demande passe par le secours.
    const envoyerMake = async () => {
      if (!site.formWebhookUrl) return false;
      try {
        const res = await fetch(site.formWebhookUrl, {
          method: "POST",
          keepalive: true,
          signal: AbortSignal.timeout(8000),
          body: new URLSearchParams({
            name,
            firstname,
            lastname,
            phone,
            email,
            message,
            offre: offre ? OFFRE_ID : "",
            page: window.location.pathname,
          }),
        });
        return res.ok;
      } catch {
        return false;
      }
    };
    const envoyerWeb3Forms = async () => {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: site.formAccessKey,
            subject: `${subjectTag}Demande de devis, ${name || "site web"}`,
            from_name: `${site.name}, site web`,
            name,
            firstname,
            lastname,
            phone,
            email,
            message,
            offre: offre ? OFFRE_ID : "aucune",
          }),
        });
        return res.ok;
      } catch {
        return false;
      }
    };

    if (useApi) {
      e.preventDefault();
      if (data.get("botcheck")) return; // honeypot
      setStatus("loading");
      // Make d'abord : il enregistre la demande, me prévient et confirme au client.
      // Web3Forms ne sert que de secours, pour ne pas recevoir chaque demande deux fois.
      const recue = (await envoyerMake()) || (await envoyerWeb3Forms());
      setInscrit(newsletter);
      setStatus(recue ? "success" : "error");
      if (recue) {
        // Comptée seulement une fois la demande vraiment partie.
        trackEvent("quote_submit", offre ? { source: "contact_form", offre: OFFRE_ID } : { source: "contact_form" });
        form.reset();
        setOffre(false);
        demandeEnvoyee(newsletter);
      }
      return;
    }

    // Fallback: mailto
    e.preventDefault();
    const subject = `${subjectTag}Demande de devis, ${name || "site web"}`;
    const body = [
      `Nom : ${name}`,
      `Téléphone : ${phone}`,
      `Email : ${email}`,
      "",
      "Projet :",
      message,
    ].join("\n");
    trackEvent("quote_submit", offre ? { source: "contact_form", offre: OFFRE_ID } : { source: "contact_form" });
    setStatus("success");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const label = "block text-base font-semibold text-ink";
  const field =
    "mt-2 w-full rounded-xl border border-[#aab3a5] bg-white px-4 py-3.5 text-lg font-normal text-ink outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600";

  // Une fois l'erreur affichée, elle disparaît dès que le champ est bien rempli.
  const control = (name: FieldName) => ({
    name,
    required: name !== "message",
    className: field,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `erreur-${name}` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (errors[name]) setErrors({ ...errors, [name]: check(name, e.target.value) });
      if (name === "message" && errors.travaux && e.target.value.trim())
        setErrors({ ...errors, travaux: undefined });
    },
  });
  const basculer = (t: Travaux) => {
    setTravaux((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
    if (errors.travaux) setErrors({ ...errors, travaux: undefined });
  };
  const problem = (name: FieldName | "travaux") =>
    errors[name] && (
      <span id={`erreur-${name}`} className="mt-2 block text-base font-medium leading-snug text-red-700">
        {errors[name]}
      </span>
    );

  if (status === "success") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex flex-1 scroll-mt-40 flex-col items-center justify-center gap-3 py-8 text-center outline-none"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl text-white">
          ✓
        </span>
        <p className="mt-2 text-3xl font-bold text-ink">Demande envoyée !</p>
        <p className="max-w-sm text-lg leading-snug text-ink-soft">
          {useApi
            ? "Merci, j'ai bien reçu votre demande. Je vous recontacte sous 24 h pour fixer une visite."
            : "Votre logiciel de messagerie va s'ouvrir. Si rien ne se passe, écrivez-moi à " +
              site.email +
              "."}
        </p>
        {inscrit && (
          <p className="max-w-sm text-base leading-snug text-ink-soft">
            Votre inscription à la newsletter est bien notée.
          </p>
        )}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6">
      {/* Honeypot anti-spam */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      {offre && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-accent px-5 py-3 text-base font-semibold text-white">
          <span>Offre de fin d&apos;année : -10 % sur votre devis</span>
          <button
            type="button"
            onClick={() => setOffre(false)}
            className="min-h-11 shrink-0 text-base font-medium underline underline-offset-4"
          >
            Retirer
          </button>
        </div>
      )}
      {remise && !offre && (
        <p className="rounded-2xl bg-accent px-5 py-3.5 text-base font-semibold text-white">
          Votre inscription à la newsletter : -5&nbsp;% sur votre devis
        </p>
      )}
      <div className="flex items-center gap-4">
        <Photo
          src="/images/portrait.jpg"
          sizes="64px"
          ratio={1}
          alt=""
          loading="lazy"
          className="h-16 w-16 shrink-0 rounded-full object-cover object-[50%_25%]"
        />
        <p className="text-base leading-snug text-ink">
          <b>Un seul interlocuteur&nbsp;: moi, Sébastien.</b> De votre demande à la dernière finition,
          c&apos;est moi qui m&apos;occupe de votre chantier.
        </p>
      </div>
      <fieldset ref={travauxRef} aria-describedby={errors.travaux ? "erreur-travaux" : undefined}>
        <legend className={label}>Vos travaux *</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TRAVAUX.map((t) => {
            const on = travaux.includes(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => basculer(t)}
                className={`min-h-12 rounded-full px-5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  on ? "bg-accent text-white" : "bg-bg text-ink hover:bg-accent-soft"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
        {problem("travaux")}
      </fieldset>
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4">
        <label className={label}>
          Prénom *
          <input {...control("firstname")} autoComplete="given-name" />
          {problem("firstname")}
        </label>
        <label className={label}>
          Nom *
          <input {...control("lastname")} autoComplete="family-name" />
          {problem("lastname")}
        </label>
        <label className={`${label} col-span-2 sm:col-span-1`}>
          Téléphone *
          <input {...control("phone")} type="tel" autoComplete="tel" />
          {problem("phone")}
        </label>
        <label className={`${label} col-span-2 sm:col-span-1`}>
          Email *
          <input {...control("email")} type="email" autoComplete="email" />
          {problem("email")}
        </label>
      </div>
      <label className={label}>
        Quelques précisions (facultatif)
        <textarea
          {...control("message")}
          rows={3}
          placeholder="Pièces, surface, délai souhaité…"
        />
      </label>
      {/* Jamais cochée d'avance : l'accord doit venir du client. */}
      <label className="flex cursor-pointer items-start gap-4 rounded-2xl bg-bg p-4 sm:p-5">
        <input
          type="checkbox"
          name="newsletter"
          value="oui"
          aria-describedby="newsletter-aide"
          className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
        <span>
          <span className="block text-base font-semibold leading-snug text-ink">
            Je veux recevoir par mail les conseils et les offres d&apos;AES&nbsp;SERVICES.
          </span>
          <span id="newsletter-aide" className="mt-1 block text-base leading-snug text-ink-soft">
            Facultatif. Un mail par mois, désinscription à tout moment.
          </span>
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-full bg-cta px-6 py-4 text-lg font-semibold text-noir transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)] disabled:opacity-60"
      >
        {status === "loading" ? "Envoi…" : "Envoyer ma demande de devis"}
      </button>
      {status === "error" && (
        <p role="alert" className="rounded-2xl bg-red-50 p-4 text-base font-medium text-red-700">
          Votre demande n&apos;est pas partie. Vérifiez votre connexion et réessayez, ou appelez-moi
          au {site.phoneDisplay}.
        </p>
      )}
      <p className="text-base leading-snug text-ink-soft">
        Gratuit et sans engagement. Je vous recontacte sous 24&nbsp;h. Les champs marqués d&apos;un * sont
        obligatoires.{" "}
        <a href={asset("/politique-de-confidentialite/")} className="underline underline-offset-4 hover:text-ink">
          Ce que je fais de vos données
        </a>
      </p>
    </form>
  );
}
