"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDownIcon } from "../icons";

type Item = { id: string; label: string; count: number };

// Menu du blog : « Toutes les prestations » + une entrée par prestation.
// Grand écran : boutons. Mobile : liste déroulante.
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
    `inline-flex min-h-12 items-center rounded-full px-6 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      isActive ? "bg-accent text-white" : "bg-white text-ink hover:bg-accent-soft"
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
          className="min-h-14 w-full appearance-none rounded-full border border-[#aab3a5] bg-white px-6 pr-12 text-lg font-semibold text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          <option value="">Toutes les prestations ({total})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label} ({c.count})
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xl text-accent" />
      </div>

      {/* Grand écran : pastilles */}
      <nav aria-label="Prestations" className="hidden flex-wrap justify-center gap-3 sm:flex">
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
            {c.label} ({c.count})
          </Link>
        ))}
      </nav>
    </div>
  );
}
