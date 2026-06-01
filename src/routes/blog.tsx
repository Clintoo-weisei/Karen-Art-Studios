import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Clock, ArrowRight } from "lucide-react";
import { PageHeader } from "./about";
import { posts } from "@/lib/blog-data";

const PAGE_SIZE = 4;

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — Karen Mixed Arts Studios" },
      { name: "description", content: "Articles on glass blowing, sculpture, metal art and the studio's workshops." },
      { property: "og:title", content: "Journal — Karen Mixed Arts Studios" },
      { property: "og:description", content: "Stories from the studio." },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => posts.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (q === "" || p.title.toLowerCase().includes(q.toLowerCase()))
  ), [cat, q]);

  const featured = posts[0];
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  return (
    <>
      <PageHeader eyebrow="Journal" title="From the Studio" subtitle="Process notes, interviews and observations from across the disciplines." />

      <section className="section-pad bg-background">
        <div className="container-art">
          {/* Featured */}
          <Link to="/blog/$slug" params={{ slug: featured.slug }} className="group grid items-center gap-8 rounded-2xl bg-white p-6 shadow-elegant md:grid-cols-2 md:p-8">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <img src={featured.image} alt={featured.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div>
              <span className="eyebrow">Featured · {featured.category}</span>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl group-hover:text-brown">{featured.title}</h2>
              <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <span>{featured.date}</span><span className="flex items-center gap-1"><Clock className="size-4" /> {featured.readTime}</span>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 font-semibold text-brown group-hover:text-gold">Read article <ArrowRight className="size-4" /></div>
            </div>
          </Link>

          {/* Filters */}
          <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => { setCat(c); setPage(1); }} className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${cat === c ? "border-brown bg-brown text-white" : "border-border text-ink/70 hover:border-brown hover:text-brown"}`}>
                  {c}
                </button>
              ))}
            </div>
            <div className="relative max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <input id="blog-search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search articles…" className="w-full rounded-full border border-border bg-white py-2 pl-9 pr-3 text-sm focus:border-brown focus:outline-none" />
            </div>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {pageItems.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="mt-5">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-gold">
                    <span>{p.category}</span><span className="text-muted-foreground">{p.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink group-hover:text-brown">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`size-10 rounded-md border text-sm font-semibold transition-colors ${page === i + 1 ? "border-brown bg-brown text-white" : "border-border text-ink hover:border-brown"}`}>{i + 1}</button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}