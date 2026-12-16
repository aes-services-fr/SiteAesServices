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

  const chip = (isActive: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? "bg-accent text-white shadow-md shadow-accent/30"
        : "bg-white text-ink ring-1 ring-accent/25 hover:bg-sage-soft"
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
      <nav aria-label="Prestations" className="hidden flex-wrap justify-center gap-2 sm:flex">
        <Link href={href()} className={chip(!active)} aria-current={!active ? "page" : undefined}>
          Toutes les prestations
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={href(c.id)}
            className={chip(active === c.id)}
            aria-current={active === c.id ? "page" : undefined}
          >
            {c.label}
            <span className={`text-xs ${active === c.id ? "text-bg/70" : "text-muted"}`}>
              {c.count}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
