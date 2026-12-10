import Link from "next/link";
import { asset } from "../../lib/asset";
import { formatDate, getCategory, type BlogPost } from "../../lib/blog";

// Encart « Le blog » de la page d'accueil : derniers articles, en second plan
// à droite de la section Prestations (en dessous sur mobile).
export function BlogTeaser({ posts }: { posts: BlogPost[] }) {
  return (
    <aside
      aria-label="Derniers articles du blog"
      className="rounded-2xl border border-line bg-bg-soft p-5 sm:p-6 lg:sticky lg:top-24"
    >
      <p className="text-sm font-semibold uppercase tracking-wide text-accent">Le blog</p>
      <h3 className="mt-1 font-serif text-xl font-bold text-ink">Conseils de peintre</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Prix, étapes et astuces par prestation, à Bourges et dans le Cher.
      </p>

      <ul className="mt-5 space-y-4">
        {posts.map((p) => {
          const cat = getCategory(p.category);
          return (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`} className="group flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(p.image)}
                  alt={p.imageAlt}
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2 text-xs">
                    {cat && <span className="font-semibold text-accent">{cat.label}</span>}
                    {p.city && <span className="text-ink-soft">{p.city}</span>}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink group-hover:text-accent">
                    {p.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-soft">{formatDate(p.date)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/blog/"
        className="mt-5 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
      >
        Voir tous les articles →
      </Link>
    </aside>
  );
}
