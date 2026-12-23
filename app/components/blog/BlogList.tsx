import Link from "next/link";
import { site, services } from "../../lib/site";
import { pageSlugByService } from "../../lib/pages-locales";
import { blogCategories, getPosts, type BlogPost } from "../../lib/blog";
import { PageHero } from "../PageHero";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { Contact } from "../Contact";
import { Boutons } from "../Boutons";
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
        <PageHero title={h1} accent={accentWord} intro={intro} />

        <section className="bg-white px-5 pb-20 pt-10 sm:px-6 sm:pb-32 sm:pt-16">
          <div className="mx-auto max-w-6xl">
            <BlogFilter categories={items} total={all.length} active={active} />

            {posts.length > 0 ? (
              <>
                <div className="mt-10 sm:mt-16">
                  <FeaturedPost post={posts[0]} />
                </div>
                {posts.length > 1 && (
                  <div className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-14 sm:mt-24 lg:gap-x-8">
                    {posts.slice(1).map((p) => (
                      <div key={p.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.34rem)]">
                        <PostCard post={p} />
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="mx-auto mt-14 max-w-2xl text-center">
                <p className="text-3xl font-bold text-ink">Les premiers articles arrivent bientôt</p>
                <p className="sous-titre mt-4 text-ink-soft">
                  En attendant, vous pouvez demander un devis gratuit
                  {service ? ` pour ${service.title.toLowerCase()}` : ""} : {site.name} se déplace à{" "}
                  {site.city} et dans un rayon de {site.radiusKm} km.
                </p>
                <Boutons source="blog_empty" className="mt-8" />
                {servicePage && (
                  <Link
                    href={`/${servicePage}/`}
                    className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    Voir la prestation&nbsp;›
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyCta />
    </>
  );
}
