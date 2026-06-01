import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PageHeader } from "./about";
import { projects, type Category } from "@/lib/portfolio-data";

const categories: ("All" | Category)[] = ["All", "Glass Art", "Sculptures", "Metal Works", "Installations", "Commissions"];

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Karen Mixed Arts Studios" },
      { name: "description", content: "Browse selected glass, sculpture, metal works and installations from the Karen studio." },
      { property: "og:title", content: "Portfolio — Karen Mixed Arts Studios" },
      { property: "og:description", content: "Selected commissioned and gallery work." },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [q, setQ] = useState("");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(() => projects.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (q === "" || p.title.toLowerCase().includes(q.toLowerCase()) || p.client.toLowerCase().includes(q.toLowerCase()))
  ), [cat, q]);

  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Selected Work" subtitle="A curated cross-section of recent projects across all disciplines." />

      <section className="border-b border-border bg-white py-6 sticky top-20 z-30">
        <div className="container-art flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${cat === c ? "border-brown bg-brown text-white" : "border-border text-ink/70 hover:border-brown hover:text-brown"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="relative max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="portfolio-search" className="sr-only">Search projects</label>
            <input id="portfolio-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects…" className="w-full rounded-full border border-border bg-background py-2 pl-9 pr-3 text-sm focus:border-brown focus:outline-none" />
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-art">
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">No projects match your filters.</p>
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {filtered.map((p, idx) => (
                <button key={p.id} onClick={() => setLightbox(idx)} className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg bg-muted text-left">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-105" />
                  <div className="p-4">
                    <span className="text-xs uppercase tracking-wider text-gold">{p.category}</span>
                    <h3 className="mt-1 font-display text-xl font-bold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.client} · {p.date}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightbox !== null && filtered[lightbox] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4" onClick={() => setLightbox(null)} role="dialog" aria-label="Image viewer">
          <button onClick={() => setLightbox(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><X className="size-6" /></button>
          <div className="max-h-[90dvh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[lightbox].image} alt={filtered[lightbox].title} className="max-h-[80dvh] w-full rounded-lg object-contain" />
            <div className="mt-4 text-white">
              <span className="text-xs uppercase tracking-wider text-gold">{filtered[lightbox].category}</span>
              <h3 className="mt-1 font-display text-2xl font-bold">{filtered[lightbox].title}</h3>
              <p className="mt-1 text-sm text-white/70">{filtered[lightbox].client} · {filtered[lightbox].date}</p>
              <p className="mt-3 text-sm text-white/85">{filtered[lightbox].description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}