import Link from "next/link";
import { site, services } from "../../lib/site";
import { pageSlugByService } from "../../lib/pages-locales";
import { blogCategories, getPosts, type BlogPost } from "../../lib/blog";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Contact } from "../Contact";
import { BookingButton } from "../BookingButton";
import { WhatsAppButton } from "../WhatsAppButton";
import { MobileStickyCta } from "../MobileStickyCta";
import { BlogFilter } from "./BlogFilter";
import { PostCard } from "./PostCard";

// Page de liste du blog : « tous les articles » ou une prestation en particulier.
export function BlogList({
  posts,
  active,
  h1,
  intro,
}: {
  posts: BlogPost[];
  active?: string;
  h1: string;
  intro: string;
}) {
  const all = getPosts();
  const items = blogCategories.map((c) => ({
    id: c.id,
    label: c.label,
    count: all.filter((p) => p.category === c.id).length,
  }));
  const category = blogCategories.find((c) => c.id === active);
  const service = category ? services.find((s) => s.id === category.serviceId) : undefined;
  const servicePage = category ? pageSlugByService[category.serviceId] : undefined;

  return (
    <>
      <Header home={false} />
      <main>
        <section className="bg-ink text-bg">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <nav aria-label="Fil d'Ariane" className="text-sm text-bg/70">
              <Link href="/" className="hover:text-bg">
                Accueil
              </Link>{" "}
              <span aria-hidden>/</span>{" "}
              {category ? (
                <>
                  <Link href="/blog/" className="hover:text-bg">
                    Blog
                  </Link>{" "}
                  <span aria-hidden>/</span> <span>{category.label}</span>
                </>
              ) : (
                <span>Blog</span>
              )}
            </nav>
            <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
              {h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-bg/80 sm:text-lg">{intro}</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <BlogFilter categories={items} total={all.length} active={active} />

          {posts.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-line bg-white p-8 text-center">
              <p className="font-serif text-xl font-bold text-ink">
                Les premiers articles arrivent bientôt
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
                En attendant, vous pouvez demander un devis gratuit
                {service ? ` pour ${service.title.toLowerCase()}` : ""} : {site.name} se déplace à{" "}
                {site.city} et dans un rayon de {site.radiusKm} km.
              </p>
              <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <BookingButton source="blog_empty" action="form" variant="primary" withArrow>
                  Demander un devis gratuit
                </BookingButton>
                {servicePage && (
                  <Link
                    href={`/${servicePage}/`}
                    className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    Voir la prestation
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
