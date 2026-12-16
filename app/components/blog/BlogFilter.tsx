"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDownIcon } from "../icons";

type Item = { id: string; label: string; count: number };

// Menu du blog : « Toutes les prestations » + une entrée par prestation.
// Grand écran : pastilles cliquables. Mobile : liste déroulante.
export function BlogFilter({
  categories,
  total,
  active,
}: {
  categories: Item[];
  total: number;
  active?: string;
}) {
  const router = useRouter();
  const href = (id?: string) => (id ? `/blog/categorie/${id}/` : "/blog/");

  const icons: Record<string, string> = {
    "mise-en-peinture": "🎨",
    "ratissage-poncage": "🧱",
    "bandes-a-placo": "📐",
    "projet-deco-complet": "✨",
    "pose-de-sol": "🪵",
    "facade-et-volets": "🏡",
  };
  const chip = (isActive: boolean) =>
    `inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-300 ${
      isActive
        ? "-translate-y-0.5 scale-105 bg-gradient-to-r from-accent to-[#5d8a4f] text-white shadow-xl shadow-accent/35 ring-2 ring-cta"
        : "bg-white text-ink shadow-md shadow-accent/10 ring-1 ring-accent/20 hover:-translate-y-1 hover:bg-sage-soft hover:shadow-lg"
    }`;

  return (
    <div>
      {/* Mobile : liste déroulante */}
      <div className="relative sm:hidden">
        <label htmlFor="blog-prestation" className="sr-only">
          Filtrer les articles par prestation
        </label>
        <select
          id="blog-prestation"
          value={active ?? ""}
          onChange={(e) => router.push(href(e.target.value || undefined))}
          className="w-full appearance-none rounded-xl border border-line bg-white px-4 py-3 pr-10 text-sm font-semibold text-ink"
        >
          <option value="">Toutes les prestations ({total})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label} ({c.count})
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft" />
      </div>

      {/* Grand écran : pastilles */}
      <nav aria-label="Prestations" className="hidden flex-wrap justify-center gap-3 sm:flex">
        <Link href={href()} className={chip(!active)} aria-current={!active ? "page" : undefined}>
          <span aria-hidden className="text-lg">📚</span>
          Toutes les prestations
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={href(c.id)}
            className={chip(active === c.id)}
            aria-current={active === c.id ? "page" : undefined}
          >
            <span aria-hidden className="text-lg">{icons[c.id] ?? "🖌️"}</span>
            {c.label}
            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-extrabold ${
                active === c.id ? "bg-cta text-ink" : "bg-sage-soft text-accent"
              }`}
            >
              {c.count}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
