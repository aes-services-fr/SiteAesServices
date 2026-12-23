import Link from "next/link";
import { Photo } from "../Photo";
import { formatDate, getCategory, type BlogPost } from "../../lib/blog";

// Carte article : photo en haut avec pastilles, corps blanc (titre, résumé), bouton orange.
export function PostCard({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-accent/15 ring-1 ring-accent/15 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/25 hover:ring-cta">
      <Link
        href={`/blog/${post.slug}/`}
        aria-label={`Lire l'article : ${post.title}`}
        className="absolute inset-0 z-20"
      />
      <div className="relative aspect-[4/3] overflow-hidden bg-accent">
        <Photo
          src={post.image}
          sizes="(min-width: 1152px) 370px, (min-width: 640px) 46vw, 92vw"
          ratio={4 / 3}
          alt={post.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1b3417]/55 via-transparent to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
          {cat && (
            <span className="rounded-full bg-cta px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-lg">{cat.label}</span>
          )}
          {post.city && (
            <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-md">
              📍 {post.city}
            </span>
          )}
        </div>
        <span className="absolute bottom-3 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-accent shadow-md">
          {formatDate(post.date)} · {post.readingMinutes} min
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-serif text-xl font-bold leading-snug text-ink sm:text-[1.35rem]">{post.title}</h2>
        <span aria-hidden className="mt-3 block h-1 w-12 rounded-full bg-cta" />
        <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">{post.description}</p>
        <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-accent/30 transition-all duration-300 group-hover:bg-cta group-hover:text-ink">
          Lire l&apos;article <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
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
        <Photo
          src={post.image}
          sizes="(min-width: 1152px) 690px, (min-width: 768px) 60vw, 92vw"
          ratio={3 / 2}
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
