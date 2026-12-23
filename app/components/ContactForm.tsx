"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import { OFFRE_EVENT, OFFRE_ID, OFFRE_LABEL, hasOffre, setOffre } from "../lib/offre";

type Status = "idle" | "loading" | "success" | "error";

// Quote form. If a Web3Forms access key is configured, submissions are sent
// straight to the painter's inbox via fetch (no mail app needed). Otherwise it
// falls back to a mailto: link, both work on a static export.
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [offre, setOffreState] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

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
        if (txt && area) area.value = txt;
      } catch {}
    };
    window.addEventListener("aes-estimation", fill);
    return () => window.removeEventListener("aes-estimation", fill);
  }, []);
  const useApi = Boolean(site.formAccessKey);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const data = new FormData(form);
    const firstname = String(data.get("firstname") || "").trim();
    const lastname = String(data.get("lastname") || "").trim();
    const name = `${firstname} ${lastname}`.trim();
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const rawMessage = String(data.get("message") || "");
    const message = offre ? `[${OFFRE_LABEL}, via le bouton de l'offre]\n${rawMessage}` : rawMessage;
    const subjectTag = offre ? "[OFFRE -10 %] " : "";

    if (useApi) {
      e.preventDefault();
      if (data.get("botcheck")) return; // honeypot
      setStatus("loading");
      trackEvent("quote_submit", offre ? { source: "contact_form", offre: OFFRE_ID } : { source: "contact_form" });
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
        setStatus(res.ok ? "success" : "error");
        if (res.ok) {
          // Prévient Make pour le mail de confirmation au client. Envoi discret :
          // une erreur ici ne doit jamais bloquer la demande de devis.
          if (site.formWebhookUrl) {
            try {
              void fetch(site.formWebhookUrl, {
                method: "POST",
                mode: "no-cors",
                keepalive: true,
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
              }).catch(() => {});
            } catch {
              /* ignoré */
            }
          }
          form.reset();
          setOffre(false);
        }
      } catch {
        setStatus("error");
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

  const label = "block text-sm font-semibold text-ink";
  const field =
    "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm font-normal text-ink outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20";

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 py-8 text-center">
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
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4">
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
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Prénom *
          <input name="firstname" required autoComplete="given-name" className={field} />
        </label>
        <label className={label}>
          Nom *
          <input name="lastname" required autoComplete="family-name" className={field} />
        </label>
        <label className={label}>
          Email *
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className={label}>
          Téléphone *
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
      </div>
      <label className={label}>
        Votre projet *
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Pièces à peindre, surface, délai souhaité…"
          className={field}
        />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-full bg-cta px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)] disabled:opacity-60"
      >
        {status === "loading" ? "Envoi…" : "Envoyer ma demande de devis"}
      </button>
      {status === "error" && (
        <p className="text-xs text-red-600">
          Une erreur est survenue. Réessayez ou appelez-moi au {site.phoneDisplay}.
        </p>
      )}
      <p className="text-xs text-muted">
        Champs marqués d&apos;un * obligatoires. Je vous recontacte sous 24h.
      </p>
    </form>
  );
}
