import Link from "next/link";
import { asset } from "../../lib/asset";
import { formatDate, getCategory, type BlogPost } from "../../lib/blog";

// Carte « magazine » : photo plein cadre, titre sur dégradé vert, pastilles orange.
export function PostCard({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <article className="group relative isolate aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent shadow-xl shadow-accent/20 ring-1 ring-accent/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/30">
      <Link
        href={`/blog/${post.slug}/`}
        aria-label={`Lire l'article : ${post.title}`}
        className="absolute inset-0 z-20"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(post.image)}
        alt={post.imageAlt}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1b3417] via-[#1b3417]/70 via-45% to-transparent"
      />
      <div className="flex items-start justify-between gap-2 p-5">
        {cat && (
          <span className="rounded-full bg-cta px-3 py-1 text-xs font-bold text-ink shadow-md">{cat.label}</span>
        )}
        {post.city && (
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
            📍 {post.city}
          </span>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-xs font-medium text-white/80">
          {formatDate(post.date)} · {post.readingMinutes} min de lecture
        </p>
        <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-white sm:text-2xl">
{post.title}
        </h2>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-100">
          {post.description}
        </p>
        <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cta text-lg font-bold text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110">
          →
        </span>
      </div>
    </article>
  );
}

// Article à la une : grande carte horizontale, photo à gauche, texte sur fond vert.
export function FeaturedPost({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <article className="group relative grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent via-[#406a37] to-[#2f4d29] shadow-2xl shadow-accent/25 ring-1 ring-accent/20 md:grid-cols-5">
      <Link
        href={`/blog/${post.slug}/`}
        aria-label={`Lire l'article : ${post.title}`}
        className="absolute inset-0 z-20"
      />
      <div className="relative min-h-[260px] overflow-hidden md:col-span-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(post.image)}
          alt={post.imageAlt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-5 top-5 rounded-full bg-cta px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink shadow-lg">
          ★ À la une
        </span>
      </div>
      <div className="flex flex-col justify-center p-7 text-white sm:p-10 md:col-span-2">
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {cat && <span className="rounded-full bg-white/15 px-3 py-1 font-bold ring-1 ring-white/25">{cat.label}</span>}
          {post.city && <span className="text-white/80">📍 {post.city}</span>}
        </div>
        <h2 className="mt-4 font-serif text-2xl font-bold leading-snug sm:text-3xl">
{post.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/85">{post.description}</p>
        <p className="mt-4 text-xs text-white/70">
          {formatDate(post.date)} · {post.readingMinutes} min de lecture
        </p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-bold text-ink transition-transform group-hover:scale-105">
          Lire l&apos;article →
        </span>
      </div>
    </article>
  );
}
