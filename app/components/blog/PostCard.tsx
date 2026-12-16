import Link from "next/link";
import { asset } from "../../lib/asset";
import { formatDate, getCategory, type BlogPost } from "../../lib/blog";

export function PostCard({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-accent/10 ring-1 ring-accent/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/blog/${post.slug}/`} className="block overflow-hidden" tabIndex={-1} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(post.image)}
          alt={post.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {cat && (
            <span className="rounded-full bg-sage-soft px-2.5 py-1 font-semibold text-accent">
              {cat.label}
            </span>
          )}
          {post.city && <span className="text-ink-soft">{post.city}</span>}
        </div>
        <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-ink">
          <Link href={`/blog/${post.slug}/`} className="hover:text-accent">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{post.description}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-ink-soft">
          <span>
            {formatDate(post.date)} · {post.readingMinutes} min de lecture
          </span>
          <Link
            href={`/blog/${post.slug}/`}
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            Lire l&apos;article →
          </Link>
        </div>
      </div>
    </article>
  );
}
