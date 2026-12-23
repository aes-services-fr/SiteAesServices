"use client";

import { useState } from "react";
import { site } from "../lib/site";
import { trackEvent } from "../lib/analytics";
import { TVA, roomTypes, tasks, type TaskId } from "../lib/estimateur";

type Room = {
  id: number;
  type: string;
  murs: string;
  plafond: string;
  sol: string;
  tasks: Record<TaskId, boolean>;
  helper: boolean;
  tour: string;
  hauteur: string;
  surface: string;
};

const newRoom = (id: number): Room => ({
  id,
  type: roomTypes[0],
  murs: "",
  plafond: "",
  sol: "",
  tasks: { peinture: true, ratissage: false, bandes: false, sol: false },
  helper: false,
  tour: "",
  hauteur: "2.5",
  surface: "",
});

const num = (v: string) => {
  const n = parseFloat(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const eur = (n: number) => `${Math.round(n / 10) * 10} €`.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
// Un seul montant quand le tarif n'a pas de fourchette.
const fourchette = (a: number, b: number) => (eur(a) === eur(b) ? eur(a) : `${eur(a)} à ${eur(b)}`);
const txtM2 = (n: number) => `${Math.round(n * 10) / 10}`.replace(".", ",");

const field =
  "w-full rounded-xl border border-[#aab3a5] bg-white px-4 py-3 text-lg font-normal text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

const question = "text-2xl font-bold leading-tight text-ink sm:text-3xl";
const etiquette = "text-base font-semibold text-ink";
const discret = "inline-flex min-h-11 items-center text-left text-base font-semibold text-accent underline-offset-4 hover:underline";

type Line = { room: string; task: string; surface: number; min: number; max: number };

export function Estimateur() {
  const [rooms, setRooms] = useState<Room[]>([newRoom(1)]);
  const [result, setResult] = useState<{
    lines: Line[];
    min: number;
    max: number;
    summary: string;
  } | null>(null);
  const [error, setError] = useState("");

  const update = (id: number, patch: Partial<Room>) =>
    setRooms((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  function compute() {
    const lines: Line[] = [];
    const problems: string[] = [];
    rooms.forEach((r, i) => {
      const name = `${r.type}${rooms.length > 1 ? ` (pièce ${i + 1})` : ""}`;
      const murs = num(r.murs);
      const plafond = num(r.plafond);
      const sol = num(r.sol);
      tasks.forEach((t) => {
        if (!r.tasks[t.id]) return;
        const surface = t.surface === "sol" ? sol : murs + plafond;
        if (surface <= 0) {
          problems.push(
            t.surface === "sol"
              ? `${name} : indiquez la surface au sol pour la pose de sol.`
              : `${name} : indiquez les m² de murs (et de plafond si concerné) pour « ${t.label} ».`,
          );
          return;
        }
        lines.push({ room: name, task: t.label, surface, min: surface * t.min, max: surface * t.max });
      });
    });
    if (!lines.length && !problems.length) problems.push("Cochez au moins une prestation.");
    if (problems.length) {
      setError(problems.join(" "));
      setResult(null);
      return;
    }
    setError("");
    const minHT = lines.reduce((s, l) => s + l.min, 0);
    const maxHT = lines.reduce((s, l) => s + l.max, 0);
    const min = minHT * (1 + TVA);
    const max = maxHT * (1 + TVA);
    const summary =
      "Estimation faite sur le site (indicative, main d'œuvre TVA 10 % incluse, hors fournitures, protection et bâchage) :\n" +
      rooms
        .map((r, i) => {
          const ts = tasks.filter((t) => r.tasks[t.id]).map((t) => t.label.toLowerCase());
          return `- ${r.type}${rooms.length > 1 ? ` ${i + 1}` : ""} : murs ${txtM2(num(r.murs))} m², plafond ${txtM2(num(r.plafond))} m², sol ${txtM2(num(r.sol))} m² → ${ts.join(", ") || "aucune prestation"}`;
        })
        .join("\n") +
      `\nEstimation indiquée : ${fourchette(min, max)} TTC.\nJe souhaite un devis officiel gratuit.`;
    setResult({ lines, min, max, summary });
    trackEvent("estimator_result", { value_min: Math.round(min), value_max: Math.round(max) });
  }

  function goToForm() {
    if (!result) return;
    try {
      sessionStorage.setItem("aes_estimation", result.summary);
    } catch {}
    window.dispatchEvent(new Event("aes-estimation"));
    trackEvent("estimator_quote_click");
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="grid gap-8">
      {rooms.map((r, i) => {
        const mursN = num(r.murs);
        const solN = num(r.sol);
        return (
          <div key={r.id} className="fond-clair rounded-3xl bg-white p-5 ring-1 ring-ink/[0.06] sm:rounded-[2rem] sm:p-10">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-accent">
                {rooms.length > 1 ? `Pièce ${i + 1}` : "Votre pièce"}
              </h3>
              {rooms.length > 1 && (
                <button
                  type="button"
                  onClick={() => setRooms((rs) => rs.filter((x) => x.id !== r.id))}
                  className="min-h-11 text-base font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
                >
                  Supprimer
                </button>
              )}
            </div>

            <fieldset className="mt-5">
              <legend className={question}>
                Quelle pièce ?
              </legend>
              <div className="mt-5 flex flex-wrap gap-2">
                {roomTypes.map((t) => {
                  const on = r.type === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => update(r.id, { type: t })}
                      className={`min-h-12 rounded-full px-5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        on ? "bg-accent text-white" : "bg-bg text-ink hover:bg-accent-soft"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-12">
              <legend className={question}>
                Quels travaux ?
              </legend>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {tasks.map((t) => (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer items-start gap-4 rounded-2xl p-5 ring-inset transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
                      r.tasks[t.id] ? "bg-sage-soft ring-2 ring-accent" : "bg-white ring-1 ring-[#aab3a5] hover:bg-bg"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={r.tasks[t.id]}
                      onChange={(e) => update(r.id, { tasks: { ...r.tasks, [t.id]: e.target.checked } })}
                      className="mt-0.5 h-6 w-6 shrink-0 accent-[var(--color-accent)]"
                    />
                    <span>
                      <span className="block text-lg font-bold leading-snug text-ink">{t.label}</span>
                      <span className="mt-0.5 block text-base leading-snug text-ink-soft">{t.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-12">
              <h4 className={question}>Les surfaces, point important</h4>
              <p className="mt-3 text-lg leading-snug text-ink-soft">
                Pour peindre, ratisser ou traiter des bandes, il faut les <b>m² des murs</b> et les{" "}
                <b>m² du plafond</b>, pas seulement les m² au sol de la pièce. Une pièce de 12 m² au
                sol a en général environ 30 m² de murs.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <label className={etiquette}>
                m² de murs
                <input
                  inputMode="decimal"
                  value={r.murs}
                  onChange={(e) => update(r.id, { murs: e.target.value })}
                  placeholder="ex. 30"
                  className={`${field} mt-1`}
                />
              </label>
              <label className={etiquette}>
                m² de plafond
                <input
                  inputMode="decimal"
                  value={r.plafond}
                  onChange={(e) => update(r.id, { plafond: e.target.value })}
                  placeholder="0 si non concerné"
                  className={`${field} mt-1`}
                />
              </label>
              <label className={etiquette}>
                m² au sol
                <input
                  inputMode="decimal"
                  value={r.sol}
                  onChange={(e) => update(r.id, { sol: e.target.value })}
                  placeholder="pour la pose de sol"
                  className={`${field} mt-1`}
                />
              </label>
            </div>

            {mursN > 0 && solN > 0 && mursN <= solN && r.tasks.peinture && (
              <p className="mt-3 text-base text-amber-800">
                Vérifiez vos m² de murs : ils sont en général plus grands que les m² au sol (hauteur sous plafond × tour de la pièce).
              </p>
            )}

            <button
              type="button"
              onClick={() => update(r.id, { helper: !r.helper })}
              className={`${discret} mt-3`}
            >
              {r.helper ? "Masquer l'aide au calcul" : "Je ne connais pas mes m² de murs : m'aider à les calculer"}
            </button>

            {r.helper && (
              <div className="apparait mt-3 grid gap-4 rounded-2xl bg-bg p-5 sm:grid-cols-3 sm:items-end">
                <label className={etiquette}>
                  Tour de la pièce (m)
                  <input
                    inputMode="decimal"
                    value={r.tour}
                    onChange={(e) => update(r.id, { tour: e.target.value })}
                    placeholder="ex. 14"
                    className={`${field} mt-1`}
                  />
                </label>
                <label className={etiquette}>
                  Hauteur sous plafond (m)
                  <input
                    inputMode="decimal"
                    value={r.hauteur}
                    onChange={(e) => update(r.id, { hauteur: e.target.value })}
                    className={`${field} mt-1`}
                  />
                </label>
                <label className={etiquette}>
                  Surface au sol (m²)
                  <input
                    inputMode="decimal"
                    value={r.surface}
                    onChange={(e) => update(r.id, { surface: e.target.value })}
                    placeholder="ex. 12"
                    className={`${field} mt-1`}
                  />
                </label>
                <p className="text-base leading-snug text-ink-soft sm:col-span-3">
                  Tour de la pièce = somme de la longueur de tous les murs. Murs = tour × hauteur, plafond = surface au sol.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const murs = num(r.tour) * num(r.hauteur);
                    const sol = num(r.surface);
                    update(r.id, {
                      murs: murs ? txtM2(murs) : r.murs,
                      plafond: sol ? txtM2(sol) : r.plafond,
                      sol: sol ? txtM2(sol) : r.sol,
                    });
                  }}
                  className="min-h-12 rounded-full bg-accent px-6 text-base font-semibold text-white hover:bg-[color-mix(in_srgb,var(--color-accent)_88%,black)] sm:col-span-3 sm:w-fit"
                >
                  Remplir les champs
                </button>
              </div>
            )}
          </div>
        );
      })}

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6">
        <button
          type="button"
          onClick={compute}
          className="min-h-14 rounded-full bg-cta px-8 text-lg font-semibold text-noir transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
        >
          Voir mon estimation
        </button>
        <button
          type="button"
          onClick={() => setRooms((rs) => [...rs, newRoom(Math.max(...rs.map((x) => x.id)) + 1)])}
          className="min-h-12 text-lg font-semibold text-accent underline-offset-4 hover:underline"
        >
          + Ajouter une autre pièce
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 p-5 text-lg text-red-700">
          {error}
        </p>
      )}

      {result && (
        <div className="fond-clair apparait rounded-3xl bg-white p-5 text-center ring-1 ring-ink/[0.06] sm:rounded-[2rem] sm:p-10" aria-live="polite">
          <p className="text-lg font-bold text-accent">Votre estimation</p>
          <p className="titre-moyen mt-2 font-bold text-ink">
            {fourchette(result.min, result.max)} <span className="text-2xl tracking-normal">TTC</span>
          </p>
          <p className="mx-auto mt-3 max-w-lg text-balance text-lg leading-snug text-ink-soft">
            Prestation de service (main d&apos;œuvre), TVA 10 % incluse. Ordre d&apos;idée uniquement.
          </p>

          <ul className="mt-8 divide-y divide-line border-y border-line text-left text-lg">
            {result.lines.map((l, i) => (
              <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4">
                <span>
                  <b className="text-ink">{l.task}</b>
                  <span className="block text-base text-ink-soft">
                    {l.room}, {txtM2(l.surface)} m²
                  </span>
                </span>
                <span className="font-bold text-ink">{fourchette(l.min * (1 + TVA), l.max * (1 + TVA))}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 text-left text-base leading-relaxed text-ink-soft">
            <p className="text-lg font-bold text-ink">Cette estimation est approximative et ne constitue pas un devis.</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-accent">
              <li>
                <b>Non compris :</b> toutes les fournitures (peinture, enduit, lames de sol, sous-couche…), la
                protection et le bâchage du chantier.
              </li>
              <li>Non compris non plus : portes, boiseries, radiateurs et supports très abîmés.</li>
              <li>
                Le montant exact, avec les fournitures, est établi dans un <b>devis officiel gratuit</b>, après
                échange ou visite.
              </li>
            </ul>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
            <button
              type="button"
              onClick={goToForm}
              className="min-h-14 rounded-full bg-cta px-8 text-lg font-semibold text-noir transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
            >
              Demander un devis gratuit
            </button>
            <a href={`tel:${site.phone}`} onClick={() => trackEvent("cta_call", { source: "estimateur" })} className="inline-flex min-h-11 items-center text-lg font-semibold text-accent underline-offset-4 hover:underline">
              ou appelez-moi : {site.phoneDisplay}&nbsp;›
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
