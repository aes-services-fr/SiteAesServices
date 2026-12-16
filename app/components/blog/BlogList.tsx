import Link from "next/link";
import { site, services } from "../../lib/site";
import { pageSlugByService } from "../../lib/pages-locales";
import { blogCategories, getPosts, type BlogPost } from "../../lib/blog";
import { PageHero } from "../PageHero";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Contact } from "../Contact";
import { BookingButton } from "../BookingButton";
import { WhatsAppButton } from "../WhatsAppButton";
import { MobileStickyCta } from "../MobileStickyCta";
import { BlogFilter } from "./BlogFilter";
import { PostCard, FeaturedPost } from "./PostCard";

// Page de liste du blog : « tous les articles » ou une prestation en particulier.
export function BlogList({
  posts,
  active,
  h1,
  accent: accentWord = "",
  intro,
}: {
  posts: BlogPost[];
  active?: string;
  h1: string;
  accent?: string;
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
        <PageHero compact title={h1} accent={accentWord} intro={intro} />

        <section className="bg-bg-soft py-10 sm:py-12"><div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BlogFilter categories={items} total={all.length} active={active} />

          {posts.length > 0 ? (
            <>
              <div className="mt-6">
                <FeaturedPost post={posts[0]} />
              </div>
              {posts.length > 1 && (
                <div className="mt-10 flex flex-wrap justify-center gap-6 lg:gap-8">
                  {posts.slice(1).map((p) => (
                    <div key={p.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.34rem)]">
                      <PostCard post={p} />
                    </div>
                  ))}
                </div>
              )}
            </>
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
        </div></section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
