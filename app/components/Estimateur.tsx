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

const roomIcon = (t: string) => {
  const k = t.toLowerCase();
  if (k.includes("chambre")) return "🛏️";
  if (k.includes("salon") || k.includes("séjour")) return "🛋️";
  if (k.includes("cuisine")) return "🍳";
  if (k.includes("bureau")) return "💻";
  if (k.includes("bain") || k.includes("wc")) return "🛁";
  if (k.includes("couloir") || k.includes("entrée")) return "🚪";
  if (k.includes("escalier")) return "🪜";
  if (k.includes("comble")) return "🏠";
  return "🎨";
};

const num = (v: string) => {
  const n = parseFloat(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const eur = (n: number) => `${Math.round(n / 10) * 10} €`.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// Un seul montant quand le tarif n'a pas de fourchette.
const fourchette = (a: number, b: number) => (eur(a) === eur(b) ? eur(a) : `${eur(a)} à ${eur(b)}`);
const txtM2 = (n: number) => `${Math.round(n * 10) / 10}`.replace(".", ",");

const field =
  "w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink-soft/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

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
    <div className="grid gap-6">
      {rooms.map((r, i) => {
        const mursN = num(r.murs);
        const solN = num(r.sol);
        return (
          <div key={r.id} className="rounded-3xl border-t-8 border-cta bg-gradient-to-b from-sage-soft/60 to-white p-6 shadow-xl shadow-accent/15 ring-1 ring-accent/10 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-serif text-2xl font-bold text-accent">
                {rooms.length > 1 ? `Pièce ${i + 1}` : "Votre pièce"}
              </h3>
              {rooms.length > 1 && (
                <button
                  type="button"
                  onClick={() => setRooms((rs) => rs.filter((x) => x.id !== r.id))}
                  className="text-sm font-medium text-ink-soft underline hover:text-ink"
                >
                  Supprimer
                </button>
              )}
            </div>

            <fieldset className="mt-5">
              <legend className="flex items-center gap-3 text-base font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cta text-sm font-bold text-ink">1</span>
                Quelle pièce ?
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {roomTypes.map((t) => {
                  const on = r.type === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => update(r.id, { type: t })}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                        on
                          ? "scale-105 bg-accent text-white shadow-lg shadow-accent/30"
                          : "bg-sage-soft text-ink ring-1 ring-accent/20 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <span aria-hidden className="text-lg">{roomIcon(t)}</span>
                      {t}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="flex items-center gap-3 text-base font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cta text-sm font-bold text-ink">2</span>
                Quels travaux ?
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {tasks.map((t) => (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 text-sm transition-all ${
                      r.tasks[t.id] ? "border-accent bg-sage-soft shadow-md ring-1 ring-accent/30" : "border-accent/15 bg-bg hover:border-accent/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={r.tasks[t.id]}
                      onChange={(e) => update(r.id, { tasks: { ...r.tasks, [t.id]: e.target.checked } })}
                      className="mt-0.5 h-5 w-5 accent-[var(--color-accent)]"
                    />
                    <span>
                      <span className="block font-semibold text-ink">{t.label}</span>
                      <span className="block text-xs text-ink-soft">{t.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 rounded-2xl bg-sage-soft p-5 text-sm text-ink-soft ring-1 ring-accent/15">
              <p className="flex items-center gap-3 text-base font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cta text-sm font-bold text-ink">3</span>
                Les surfaces, point important
              </p>
              <p className="mt-1">
                Pour peindre, ratisser ou traiter des bandes, il faut les <b>m² des murs</b> et les{" "}
                <b>m² du plafond</b>, pas seulement les m² au sol de la pièce. Une pièce de 12 m² au
                sol a en général environ 30 m² de murs.
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label className="text-sm font-medium text-ink">
                m² de murs
                <input
                  inputMode="decimal"
                  value={r.murs}
                  onChange={(e) => update(r.id, { murs: e.target.value })}
                  placeholder="ex. 30"
                  className={`${field} mt-1`}
                />
              </label>
              <label className="text-sm font-medium text-ink">
                m² de plafond
                <input
                  inputMode="decimal"
                  value={r.plafond}
                  onChange={(e) => update(r.id, { plafond: e.target.value })}
                  placeholder="0 si non concerné"
                  className={`${field} mt-1`}
                />
              </label>
              <label className="text-sm font-medium text-ink">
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
              <p className="mt-2 text-xs text-amber-700">
                Vérifiez vos m² de murs : ils sont en général plus grands que les m² au sol (hauteur sous plafond × tour de la pièce).
              </p>
            )}

            <button
              type="button"
              onClick={() => update(r.id, { helper: !r.helper })}
              className="mt-3 text-sm font-medium text-accent underline"
            >
              {r.helper ? "Masquer l'aide au calcul" : "Je ne connais pas mes m² de murs : m'aider à les calculer"}
            </button>

            {r.helper && (
              <div className="mt-3 grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-3">
                <label className="text-xs font-medium text-ink">
                  Tour de la pièce (m)
                  <input
                    inputMode="decimal"
                    value={r.tour}
                    onChange={(e) => update(r.id, { tour: e.target.value })}
                    placeholder="ex. 14"
                    className={`${field} mt-1`}
                  />
                </label>
                <label className="text-xs font-medium text-ink">
                  Hauteur sous plafond (m)
                  <input
                    inputMode="decimal"
                    value={r.hauteur}
                    onChange={(e) => update(r.id, { hauteur: e.target.value })}
                    className={`${field} mt-1`}
                  />
                </label>
                <label className="text-xs font-medium text-ink">
                  Surface au sol (m²)
                  <input
                    inputMode="decimal"
                    value={r.surface}
                    onChange={(e) => update(r.id, { surface: e.target.value })}
                    placeholder="ex. 12"
                    className={`${field} mt-1`}
                  />
                </label>
                <p className="text-xs text-ink-soft sm:col-span-3">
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
                  className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white sm:col-span-3 sm:w-fit"
                >
                  Remplir les champs
                </button>
              </div>
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setRooms((rs) => [...rs, newRoom(Math.max(...rs.map((x) => x.id)) + 1)])}
          className="rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent hover:bg-accent/10"
        >
          + Ajouter une autre pièce
        </button>
        <button
          type="button"
          onClick={compute}
          className="rounded-full bg-cta px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
        >
          Voir mon estimation
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {result && (
        <div className="rounded-3xl bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] p-7 text-white shadow-2xl shadow-accent/30 sm:p-9" aria-live="polite">
          <p className="text-sm font-semibold uppercase tracking-wide text-cta">Votre estimation</p>
          <p className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
            {fourchette(result.min, result.max)} <span className="text-lg font-semibold">TTC</span>
          </p>
          <p className="mt-1 text-sm text-white/80">
            Prestation de service (main d&apos;œuvre), TVA 10 % incluse. Ordre d&apos;idée uniquement.
          </p>

          <ul className="mt-5 divide-y divide-white/20 rounded-2xl bg-white/10 text-sm ring-1 ring-white/20">
            {result.lines.map((l, i) => (
              <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                <span>
                  <b className="text-white">{l.task}</b>
                  <span className="text-white/75">
                    {" "}
                    · {l.room} · {txtM2(l.surface)} m²
                  </span>
                </span>
                <span className="font-semibold text-white">
                  {fourchette(l.min * (1 + TVA), l.max * (1 + TVA))}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-semibold">Cette estimation est approximative et ne constitue pas un devis.</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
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

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={goToForm}
              className="rounded-full bg-cta px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
            >
              Demander un devis gratuit
            </button>
            <a href={`tel:${site.phone}`} onClick={() => trackEvent("cta_call", { source: "estimateur" })} className="py-2 text-base font-semibold text-white underline underline-offset-4">
              ou appelez-moi : {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
