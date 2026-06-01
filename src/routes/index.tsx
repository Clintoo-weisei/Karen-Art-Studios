import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Flame, Hammer, Sparkles, Wrench, Users, Building2, ArrowRight, Quote, Star, Mail, CalendarCheck } from "lucide-react";
import heroGlass from "@/assets/hero-glass.jpg";
import heroMetal from "@/assets/hero-metal.jpg";
import heroHandmade from "@/assets/hero-handmade.jpg";
import heroCommission from "@/assets/hero-commission.jpg";
import { projects } from "@/lib/portfolio-data";
import { posts } from "@/lib/blog-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karen Mixed Arts Studios — Glass, Sculpture & Metal Art" },
      { name: "description", content: "Multi-disciplinary art studio in Karen, Nairobi: glass blowing, sculpture, metal works, workshops and custom commissions." },
      { property: "og:title", content: "Karen Mixed Arts Studios" },
      { property: "og:description", content: "Glass, sculpture and metal art handmade in Karen, Nairobi." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const slides = [
  { image: heroGlass, eyebrow: "Hot Shop", title: "Glass Blowing Artistry", text: "Molten silica shaped by breath, gravity and decades of practice." },
  { image: heroMetal, eyebrow: "Forge", title: "Metal Sculptures", text: "Bold architectural forms in copper, bronze and steel." },
  { image: heroHandmade, eyebrow: "Studio", title: "Handmade Creative Masterpieces", text: "Every piece begins with the maker's hand and ends with your story." },
  { image: heroCommission, eyebrow: "Bespoke", title: "Custom Art Commissions", text: "Original work, designed for your space and your story." },
];

function HomePage() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* HERO SLIDER */}
      <section className="relative -mt-20 h-[100dvh] min-h-[600px] overflow-hidden">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
            aria-hidden={i !== active}
          >
            <img src={s.image} alt="" className="size-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
            <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-ink/50 to-brown/60" />
          </div>
        ))}
        <div className="relative z-10 flex h-full items-center">
          <div className="container-art text-white">
            <div key={active} className="max-w-3xl animate-fade-up">
              <span className="eyebrow !text-gold">{slides[active].eyebrow}</span>
              <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl">
                {slides[active].title}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/85">{slides[active].text}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/portfolio" className="btn-gold">Explore Gallery</Link>
                <Link to="/workshops" className="btn-outline-light">Book a Workshop</Link>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition-colors hover:bg-white/20"
          aria-label="Previous slide"
        ><ChevronLeft className="size-6" /></button>
        <button
          onClick={() => setActive((a) => (a + 1) % slides.length)}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition-colors hover:bg-white/20"
          aria-label="Next slide"
        ><ChevronRight className="size-6" /></button>

        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-10 bg-gold" : "w-4 bg-white/40"}`}
            />
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-pad bg-background">
        <div className="container-art grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="eyebrow">About the Studio</span>
            <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">
              Where fire, stone and steel become story.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Karen Mixed Arts Studios is a working atelier in Karen, Nairobi. For over a decade we have brought together glass blowers, sculptors and metal artists under one roof, producing original pieces for collectors, hotels and public spaces across East Africa.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-brown hover:text-gold">
              Read our story <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[["12+", "Years"], ["400+", "Pieces"], ["8", "Artists"], ["50+", "Workshops/yr"], ["30+", "Commissions"], ["5", "Disciplines"]].map(([n, l]) => (
              <div key={l} className="rounded-lg border border-border bg-white p-5 shadow-elegant">
                <div className="font-display text-3xl font-bold text-brown">{n}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIQUE SPOTLIGHT SLIDER */}
      <SpotlightSlider />

      {/* METAL WORKS — sidebar layout */}
      <MetalWorksSpotlight />

      {/* SERVICES */}
      <section className="section-pad bg-white">
        <div className="container-art">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">What We Do</span>
            <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">Featured Services</h2>
            <p className="mt-4 text-muted-foreground">Six disciplines, one studio — every project a collaboration.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Flame, title: "Glass Blowing", text: "Vases, sculptural vessels and lighting from the hot shop." },
              { icon: Hammer, title: "Sculpture Creation", text: "Wood, stone and mixed-media figurative and abstract work." },
              { icon: Wrench, title: "Metal Artwork", text: "Wall pieces, gates and architectural metalwork." },
              { icon: Sparkles, title: "Custom Commissions", text: "Original pieces designed around your space and story." },
              { icon: Users, title: "Art Workshops", text: "Hands-on classes for beginners and advanced practitioners." },
              { icon: Building2, title: "Corporate Art Projects", text: "Large-scale installations for hotels, offices and public spaces." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="group rounded-xl border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
                <div className="flex size-14 items-center justify-center rounded-lg bg-gradient-gold text-ink shadow-gold">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brown group-hover:text-gold">
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="section-pad bg-background">
        <div className="container-art">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">Featured Portfolio</h2>
            </div>
            <Link to="/portfolio" className="btn-primary">View All Work</Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {projects.slice(0, 6).map((p) => (
              <Link key={p.id} to="/portfolio" className="group relative aspect-square overflow-hidden rounded-lg bg-muted">
                <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-xs uppercase tracking-wider text-gold">{p.category}</span>
                  <h3 className="font-display text-xl font-bold">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* JOURNAL */}
      <section className="section-pad bg-white">
        <div className="container-art">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">The Journal</span>
              <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">Notes from the Studio</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">Process diaries, exhibition stories and reflections from our makers.</p>
            </div>
            <Link to="/blog" className="btn-primary">All Articles</Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="mt-5">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-gold">
                    <span>{p.category}</span><span className="text-muted-foreground">{p.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-brown">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-white">
        <div className="container-art relative text-center">
          <span className="eyebrow !text-gold">Stay Inspired</span>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl lg:text-6xl">Join the Studio Newsletter</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">Monthly drops of new work, exhibition invites and early workshop access.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="cta-email" className="sr-only">Email</label>
            <input
              id="cta-email" type="email" required placeholder="you@example.com"
              className="flex-1 rounded-md bg-white/10 px-5 py-3 text-white placeholder:text-white/50 backdrop-blur focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button type="submit" className="btn-gold">Subscribe</button>
          </form>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border-2 border-white/80 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-ink"><Mail className="size-4" /> Contact Us</Link>
            <Link to="/workshops" className="btn-gold"><CalendarCheck className="size-4" /> Book a Visit</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SpotlightSlider() {
  const items = projects.slice(0, 5);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 5500);
    return () => clearInterval(t);
  }, [items.length]);
  const current = items[idx];
  return (
    <section className="section-pad bg-ink text-white">
      <div className="container-art">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow !text-gold">Studio Spotlight</span>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">A Closer Look</h2>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)} aria-label="Previous spotlight" className="rounded-full border border-white/20 p-3 hover:bg-white/10"><ChevronLeft className="size-5" /></button>
            <button onClick={() => setIdx((i) => (i + 1) % items.length)} aria-label="Next spotlight" className="rounded-full border border-white/20 p-3 hover:bg-white/10"><ChevronRight className="size-5" /></button>
          </div>
        </div>

        <div key={current.id} className="mt-10 grid items-center gap-10 md:grid-cols-2 animate-fade-up">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <img src={current.image} alt={current.title} loading="lazy" className="size-full object-cover" />
            <div className="absolute left-4 top-4 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink">{current.category}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-gold">{current.date} · {current.client}</div>
            <h3 className="mt-4 font-display text-4xl font-bold md:text-5xl">{current.title}</h3>
            <p className="mt-6 text-lg text-white/80">{current.description}</p>
            <div className="mt-8 flex gap-3">
              {items.map((_, k) => (
                <button key={k} onClick={() => setIdx(k)} aria-label={`Spotlight ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === idx ? "w-12 bg-gold" : "w-6 bg-white/30"}`} />
              ))}
            </div>
            <div className="mt-10 flex gap-4">
              <Link to="/portfolio" className="btn-gold">Explore Portfolio</Link>
              <Link to="/contact" className="btn-outline-light">Commission a Piece</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetalWorksSpotlight() {
  const metal = projects.filter((p) => p.category === "Metal Works" || p.category === "Installations").slice(0, 4);
  return (
    <section className="section-pad bg-background">
      <div className="container-art grid gap-10 lg:grid-cols-[320px_1fr]">
        {/* Sticky sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">The Forge</span>
          <h2 className="mt-3 font-display text-4xl font-bold text-ink">Metal Works</h2>
          <p className="mt-4 text-muted-foreground">Hand-forged steel, copper and bronze pieces — from wall sculptures to architectural installations.</p>
          <ul className="mt-6 space-y-3 text-sm text-ink/80">
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-gold" /> Hand-forged in our Karen workshop</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-gold" /> Custom finishes &amp; patinas</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-gold" /> Architectural &amp; residential scale</li>
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/services" className="btn-primary">Our Metalwork Services</Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-brown px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brown hover:bg-brown hover:text-white"><Mail className="size-4" /> Request a Quote</Link>
          </div>
        </aside>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {metal.map((p, i) => (
            <Link key={p.id} to="/portfolio" className={`group relative block overflow-hidden rounded-xl bg-muted ${i === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-square"}`}>
              <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold">{p.category}</span>
                <h3 className="mt-1 font-display text-xl font-bold">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Aisha Mwende", role: "Hotel Owner, Sankara", quote: "Karen's bronze figure has become the heart of our lobby. Guests photograph it more than the architecture." },
    { name: "David Otieno", role: "Architect, Velocity", quote: "Three commissions in, and the studio still surprises me. Honest craftsmanship with a contemporary edge." },
    { name: "Priya Shah", role: "Private Collector", quote: "The glass piece I commissioned is unlike anything I've owned. They listened, they sketched, they nailed it." },
    { name: "Mark Kibe", role: "Workshop Student", quote: "Spent a weekend at the hot shop and left with my own glass vessel. Patient, brilliant teachers." },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <section className="section-pad bg-ink text-white">
      <div className="container-art">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow !text-gold">Kind Words</span>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">From Our Clients</h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <Quote className="mx-auto size-10 text-gold" />
          <p key={i} className="mt-6 font-display text-2xl leading-snug animate-fade-up md:text-3xl">
            "{items[i].quote}"
          </p>
          <div className="mt-6 flex justify-center gap-0.5">
            {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-gold text-gold" />)}
          </div>
          <div className="mt-4">
            <div className="font-semibold text-gold">{items[i].name}</div>
            <div className="text-sm text-white/60">{items[i].role}</div>
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {items.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Testimonial ${k + 1}`} className={`size-2 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "bg-white/30"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
