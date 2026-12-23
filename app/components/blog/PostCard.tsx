import Link from "next/link";
import { Photo } from "../Photo";
import { typo } from "../../lib/typo";
import { formatDate, getCategory, type BlogPost } from "../../lib/blog";

const lire = "mt-4 block text-lg font-semibold text-accent underline-offset-4 group-hover:underline";
const cadre =
  "group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent";
const image = "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]";

function reperes(post: BlogPost) {
  return [getCategory(post.category)?.label, post.city].filter(Boolean).join(", ");
}

// Carte article : photo, puis prestation, titre, résumé et date dessous.
export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article>
      <Link href={`/blog/${post.slug}/`} className={cadre}>
        <span className="block aspect-[4/3] overflow-hidden rounded-3xl bg-bg-soft">
          <Photo
            src={post.image}
            sizes="(min-width: 1152px) 370px, (min-width: 640px) 46vw, 92vw"
            ratio={4 / 3}
            alt={post.imageAlt}
            loading="lazy"
            className={image}
          />
        </span>
        <span className="mt-5 block text-base font-semibold text-accent">{reperes(post)}</span>
        <h2 className="mt-1 text-2xl font-bold leading-tight text-ink">{typo(post.title)}</h2>
        <span className="mt-3 line-clamp-3 text-lg leading-snug text-ink-soft">{typo(post.description)}</span>
        <span className="mt-3 block text-base text-muted">
          {formatDate(post.date)}, {post.readingMinutes} min de lecture
        </span>
        <span className={lire}>Lire l&apos;article&nbsp;›</span>
      </Link>
    </article>
  );
}

// Article à la une : grande photo à gauche, texte à droite.
export function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <article>
      <Link href={`/blog/${post.slug}/`} className={`${cadre} md:grid md:grid-cols-[1.35fr_1fr] md:items-center md:gap-14`}>
        <span className="block aspect-[4/3] overflow-hidden rounded-3xl bg-bg-soft sm:rounded-[2rem]">
          <Photo
            src={post.image}
            sizes="(min-width: 1152px) 640px, (min-width: 768px) 55vw, 92vw"
            ratio={4 / 3}
            alt={post.imageAlt}
            className={image}
          />
        </span>
        <span className="mt-6 block md:mt-0">
          <span className="block text-base font-semibold text-accent sm:text-lg">À la une, {reperes(post)}</span>
          <h2 className="mt-2 text-3xl font-bold leading-[1.1] text-ink sm:text-4xl">{typo(post.title)}</h2>
          <span className="mt-4 block text-lg leading-snug text-ink-soft sm:text-xl">{typo(post.description)}</span>
          <span className="mt-4 block text-base text-muted">
            {formatDate(post.date)}, {post.readingMinutes} min de lecture
          </span>
          <span className={lire}>Lire l&apos;article&nbsp;›</span>
        </span>
      </Link>
    </article>
  );
}
