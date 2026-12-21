import { site, reviews } from "../lib/site";
import { GoogleRating } from "./GoogleRating";
import { TrustindexWidget } from "./TrustindexWidget";
import { StarIcon } from "./icons";
import type { Review } from "../lib/site";

const VISIBLE = 6;

function Card({ r }: { r: Review }) {
  const initial = r.author.trim().charAt(0).toUpperCase();
  return (
    // Cadre doré dégradé + halo chaud : se détache du fond sombre et ne
    // ressemble pas aux cartes vertes des prestations.
    <blockquote className="group relative rounded-2xl bg-gradient-to-br from-cta via-[#ffe08f] to-cta p-[2.5px] shadow-[0_12px_40px_-12px_rgba(245,167,33,0.65)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_50px_-10px_rgba(245,167,33,0.85)]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[0.9rem] bg-[#fffaf0] p-6">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-1 -top-7 select-none font-serif text-[9rem] leading-none text-cta/30"
        >
          &rdquo;
        </span>
        <div className="relative flex items-center gap-1 text-cta drop-shadow-[0_1px_4px_rgba(245,167,33,0.55)]">
          {Array.from({ length: r.rating }).map((_, j) => (
            <StarIcon key={j} className="text-2xl" />
          ))}
        </div>
        <p className="relative mt-3 text-[15px] leading-relaxed text-ink">{r.text}</p>
        <footer className="relative mt-auto flex items-center gap-3 pt-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-lg font-bold text-cta ring-2 ring-cta">
            {initial}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block font-bold text-ink">{r.author}</span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-accent">
              Avis Google · {r.rating}/5
            </span>
          </span>
        </footer>
      </div>
    </blockquote>
  );
}

// Reviews section on a full-width charcoal band (marks a section change), with
// white review cards.
export function Reviews({ bg = "bg-sage-soft" }: { bg?: string } = {}) {
  if (!site.google.hasReviews && reviews.length === 0) return null;

  return (
    <section id="avis" className={`${bg} py-20 text-ink`}>
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="flex justify-center">
          <GoogleRating variant="light" />
        </div>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
          Ils nous ont fait confiance
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          {site.google.hasReviews
            ? `${site.google.reviewCount} clients nous ont laissé un avis sur Google, avec une note moyenne de ${site.google.rating}/5.`
            : "Découvrez les retours de nos clients."}
        </p>

        {site.trustindex.widgetId ? (
          <TrustindexWidget widgetId={site.trustindex.widgetId} />
        ) : reviews.length > 0 && (
          <>
            <div className="mt-10 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
              {reviews.slice(0, VISIBLE).map((r, i) => (
                <Card key={i} r={r} />
              ))}
            </div>
            {reviews.length > VISIBLE && (
              <details className="group mt-5">
                <summary className="mx-auto inline-flex cursor-pointer list-none items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink ring-1 ring-accent/40 transition-colors hover:bg-white/60 group-open:hidden bg-white/50">
                  Voir plus d&apos;avis ({reviews.length - VISIBLE})
                </summary>
                <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
                  {reviews.slice(VISIBLE).map((r, i) => (
                    <Card key={i} r={r} />
                  ))}
                </div>
              </details>
            )}
          </>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {site.google.writeReviewUrl && (
            <a
              href={site.google.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--color-cta)_88%,black)]"
            >
              Laisser un avis sur Google
            </a>
          )}
          {site.google.reviewUrl && (
            <a
              href={site.google.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink ring-1 ring-accent/40 transition-colors hover:bg-white/60"
            >
              Lire les avis sur Google
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
