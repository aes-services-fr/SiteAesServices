import { site, googleReviews } from "../lib/site";
import { GoogleG } from "./GoogleG";
import { ReviewsCarousel } from "./ReviewsCarousel";
import { TrustindexWidget } from "./TrustindexWidget";
import { StarIcon } from "./icons";

// Reviews section on a full-width charcoal band (marks a section change), with
// white review cards.
export function Reviews({ bg = "bg-sage-soft" }: { bg?: string } = {}) {
  if (!site.google.hasReviews && googleReviews.length === 0) return null;

  return (
    <section id="avis" className={`${bg} py-20 text-ink`}>
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="font-serif text-3xl font-bold sm:text-4xl">
          Ils m'ont fait confiance
        </h2>
        {site.google.hasReviews ? (
          <div className="mt-5 flex items-center justify-center gap-4">
            <GoogleG className="h-11 w-11 shrink-0" />
            <span className="font-serif text-5xl font-bold leading-none">{site.google.rating}</span>
            <span className="text-left">
              <span className="flex gap-0.5 text-[#f5a623]" role="img" aria-label={`Note ${site.google.rating} sur 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="text-2xl" />
                ))}
              </span>
              <span className="mt-1 block text-sm text-ink-soft">{site.google.reviewCount} avis sur Google</span>
            </span>
          </div>
        ) : (
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">Découvrez les retours de mes clients.</p>
        )}

        {site.trustindex.widgetId ? (
          <TrustindexWidget widgetId={site.trustindex.widgetId}>
            <ReviewsCarousel reviews={googleReviews} />
          </TrustindexWidget>
        ) : (
          <ReviewsCarousel reviews={googleReviews} />
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {site.google.writeReviewUrl && (
            <a
              href={site.google.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink ring-1 ring-accent/40 transition-colors hover:bg-white/60"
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
              {site.google.hasReviews ? `Lire les ${site.google.reviewCount} avis sur Google` : "Lire les avis sur Google"}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
