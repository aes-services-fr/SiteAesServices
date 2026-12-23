import Link from "next/link";
import { Photo } from "../Photo";
import { MapPinIcon, StarIcon } from "../icons";
import { typo } from "../../lib/typo";
import { formatDate, getCategory, type BlogPost } from "../../lib/blog";

const image = "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]";
const pastille = "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3.5 py-1 text-[0.9375rem] font-bold leading-tight";

function Ville({ post, className }: { post: BlogPost; className: string }) {
  if (!post.city) return null;
  return (
    <span className={`${pastille} ${className}`}>
      <MapPinIcon aria-hidden className="shrink-0" /> {post.city}
    </span>
  );
}

const repere = (post: BlogPost) => `${formatDate(post.date)}, ${post.readingMinutes} min de lecture`;

// Carte article : prestation et ville sur la photo, puis titre, résumé et bouton sur fond blanc.
export function PostCard({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}/`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-12px_rgb(47_77_41/0.28)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-14px_rgb(47_77_41/0.42)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span className="relative block aspect-[4/3] overflow-hidden bg-bg-soft">
          <Photo
            src={post.image}
            sizes="(min-width: 1152px) 370px, (min-width: 640px) 46vw, 92vw"
            ratio={4 / 3}
            alt={post.imageAlt}
            loading="lazy"
            className={image}
          />
          <span className="absolute inset-x-3.5 bottom-3.5 flex flex-wrap gap-2">
            {cat && <span className={`${pastille} bg-foret text-white`}>{cat.label}</span>}
            <Ville post={post} className="bg-white text-foret" />
          </span>
        </span>
        <span className="flex flex-1 flex-col p-6">
          <h2 className="text-balance text-2xl font-bold leading-tight text-ink">{typo(post.title)}</h2>
          <span aria-hidden className="mt-4 block h-1 w-12 rounded-full bg-cta" />
          <span className="mt-4 line-clamp-3 text-lg leading-snug text-ink-soft">{typo(post.description)}</span>
          <span className="mt-3 block text-base text-muted">{repere(post)}</span>
          <span className="mt-auto pt-6">
            <span className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-base font-bold text-white transition-colors group-hover:bg-foret">
              Lire l&apos;article&nbsp;›
            </span>
          </span>
        </span>
      </Link>
    </article>
  );
}

// Article à la une : grande carte vert foncé, photo à gauche avec l'étoile « À la une ».
export function FeaturedPost({ post }: { post: BlogPost }) {
  const cat = getCategory(post.category);
  return (
    <article>
      <Link
        href={`/blog/${post.slug}/`}
        className="fond-vert group block overflow-hidden rounded-3xl shadow-[0_24px_50px_-18px_rgb(47_77_41/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a7340] sm:rounded-[2rem] md:grid md:grid-cols-[1.3fr_1fr]"
      >
        <span className="relative block aspect-[4/3] overflow-hidden bg-bg-soft md:aspect-auto md:min-h-[30rem]">
          <Photo
            src={post.image}
            sizes="(min-width: 1152px) 650px, (min-width: 768px) 55vw, 92vw"
            ratio={4 / 3}
            alt={post.imageAlt}
            className={`${image} md:absolute md:inset-0`}
          />
          <span className="absolute left-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-cta px-5 text-lg font-bold text-noir shadow-lg sm:left-6 sm:top-6">
            <StarIcon aria-hidden className="text-xl" /> À la une
          </span>
        </span>
        <span className="flex flex-col justify-center p-6 sm:p-10">
          <span className="flex flex-wrap gap-2">
            {cat && <span className={`${pastille} bg-white text-foret`}>{cat.label}</span>}
            <Ville post={post} className="bg-white/15 text-white" />
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] text-white sm:text-4xl">{typo(post.title)}</h2>
          <span className="mt-4 block text-lg leading-snug text-ink-soft sm:text-xl">{typo(post.description)}</span>
          <span className="mt-4 block text-base text-muted">{repere(post)}</span>
          <span className="mt-7 inline-flex min-h-12 w-fit items-center rounded-full bg-white px-6 text-lg font-bold text-foret transition-colors group-hover:bg-accent-soft">
            Lire l&apos;article&nbsp;›
          </span>
        </span>
      </Link>
    </article>
  );
}
