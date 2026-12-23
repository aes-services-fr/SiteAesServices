"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../lib/site";
import { Photo } from "./Photo";
import { trackEvent } from "../lib/analytics";
import { OFFRE_EVENT, OFFRE_ID, OFFRE_LABEL, hasOffre, setOffre } from "../lib/offre";

type Status = "idle" | "loading" | "success" | "error";

// Travaux à cocher : le client n'a plus à tout écrire.
const TRAVAUX = ["Peinture", "Ratissage", "Bandes à placo", "Pose de sol", "Projet déco", "Extérieur"] as const;
export type Travaux = (typeof TRAVAUX)[number];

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
  const [errors, setErrors] = useState<Errors>({});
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
    const rawMessage = [travaux.length ? `Travaux : ${travaux.join(", ")}` : "", precisions]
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
      trackEvent("quote_submit", offre ? { source: "contact_form", offre: OFFRE_ID } : { source: "contact_form" });
      // Make d'abord : il enregistre la demande, me prévient et confirme au client.
      // Web3Forms ne sert que de secours, pour ne pas recevoir chaque demande deux fois.
      const recue = (await envoyerMake()) || (await envoyerWeb3Forms());
      setStatus(recue ? "success" : "error");
      if (recue) {
        form.reset();
        setOffre(false);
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

  const label = "block text-[15px] font-semibold text-ink";
  const field =
    "mt-1.5 w-full rounded-xl border border-[#aab3a5] bg-white px-4 py-3 text-base font-normal text-ink outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-600";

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
      <span id={`erreur-${name}`} className="mt-1.5 block text-sm font-medium text-red-700">
        {errors[name]}
      </span>
    );

  if (status === "success") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex h-full scroll-mt-40 flex-col items-center justify-center gap-3 py-8 text-center outline-none"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-2xl text-accent">
          ✓
        </span>
        <p className="font-serif text-lg font-bold text-ink">Demande envoyée !</p>
        <p className="max-w-xs text-sm text-ink-soft">
          {useApi
            ? "Merci, j'ai bien reçu votre demande et je vous recontacte sous 24h."
            : "Votre logiciel de messagerie va s'ouvrir. Si rien ne se passe, écrivez-moi à " +
              site.email +
              "."}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4">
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
        <div className="flex items-center justify-between gap-3 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white ring-2 ring-cta">
          <span>🎄 Offre de fin d&apos;année : -10 % sur votre devis</span>
          <button
            type="button"
            onClick={() => setOffre(false)}
            className="shrink-0 text-xs font-medium text-white/80 underline hover:text-white"
          >
            Retirer
          </button>
        </div>
      )}
      <div className="flex items-center gap-3 rounded-2xl bg-bg-soft p-3">
        <Photo
          src="/images/portrait.jpg"
          sizes="56px"
          ratio={1}
          alt=""
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-full object-cover object-[50%_25%] ring-2 ring-cta"
        />
        <p className="text-[15px] leading-snug text-ink">
          <b>Un seul interlocuteur&nbsp;: moi, Sébastien.</b> De votre demande à la dernière finition,
          c&apos;est moi qui m&apos;occupe de votre chantier.
        </p>
      </div>
      <fieldset ref={travauxRef} aria-describedby={errors.travaux ? "erreur-travaux" : undefined}>
        <legend className={label}>Vos travaux *</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TRAVAUX.map((t) => {
            const on = travaux.includes(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => basculer(t)}
                className={`min-h-11 rounded-full px-4 text-[15px] font-semibold ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  on ? "bg-accent text-white ring-accent" : "bg-white text-ink ring-[#aab3a5] hover:bg-sage-soft"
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
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-full bg-cta px-6 py-3.5 text-base font-bold text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)] disabled:opacity-60"
      >
        {status === "loading" ? "Envoi…" : "Envoyer ma demande de devis"}
      </button>
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
          Votre demande n&apos;est pas partie. Vérifiez votre connexion et réessayez, ou appelez-moi
          au {site.phoneDisplay}.
        </p>
      )}
      <p className="text-sm text-ink-soft">
        Gratuit et sans engagement. Je vous recontacte sous 24&nbsp;h. Les champs marqués d&apos;un * sont
        obligatoires.
      </p>
    </form>
  );
}
