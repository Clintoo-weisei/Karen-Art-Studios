import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — Karen Mixed Arts Studios` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:type", content: "article" },
          { property: "og:image", content: loaderData.post.image },
        ]
      : [],
    links: loaderData ? [{ rel: "canonical", href: `/blog/${loaderData.post.slug}` }] : [],
  }),
  component: BlogPostPage,
  notFoundComponent: () => (
    <div className="container-art py-32 text-center">
      <h1 className="font-display text-4xl font-bold text-ink">Article not found</h1>
      <Link to="/blog" className="btn-primary mt-6">Back to journal</Link>
    </div>
  ),
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article>
      <header className="bg-gradient-hero pb-16 pt-16 text-white md:pb-24 md:pt-20">
        <div className="container-art max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-gold"><ArrowLeft className="size-4" /> Back to journal</Link>
          <span className="mt-6 block text-xs font-semibold uppercase tracking-[0.25em] text-gold">{post.category}</span>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-6xl">{post.title}</h1>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            <span className="flex items-center gap-2"><User className="size-4" /> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar className="size-4" /> {post.date}</span>
            <span className="flex items-center gap-2"><Clock className="size-4" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      <div className="container-art -mt-8 max-w-4xl">
        <img src={post.image} alt={post.title} className="aspect-[16/9] w-full rounded-xl object-cover shadow-elegant" />
      </div>

      <section className="section-pad">
        <div className="container-art max-w-3xl space-y-6 text-lg leading-relaxed text-ink/85">
          {post.content.map((para: string, i: number) => <p key={i}>{para}</p>)}
        </div>
      </section>

      <section className="border-t border-border bg-white py-16">
        <div className="container-art">
          <h2 className="font-display text-3xl font-bold text-ink">Keep reading</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} to="/blog/$slug" params={{ slug: r.slug }} className="group block">
                <div className="aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                  <img src={r.image} alt={r.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink group-hover:text-brown">{r.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}