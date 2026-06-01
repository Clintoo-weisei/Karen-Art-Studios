import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Heart, Leaf, Sparkles, Users, ShieldCheck } from "lucide-react";
import studio from "@/assets/studio.jpg";
import art1 from "@/assets/art-1.jpg";
import art4 from "@/assets/art-4.jpg";
import art5 from "@/assets/art-5.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Karen Mixed Arts Studios" },
      { name: "description", content: "The story, mission and artists behind Karen Mixed Arts Studios in Nairobi, Kenya." },
      { property: "og:title", content: "About — Karen Mixed Arts Studios" },
      { property: "og:description", content: "Meet the artists and discover the story of our Karen, Nairobi atelier." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="A Studio Shaped by Many Hands" subtitle="Twelve years of craft, collaboration and conversation with material." />

      <section className="section-pad bg-background">
        <div className="container-art grid items-center gap-12 md:grid-cols-2">
          <img src={studio} alt="Inside Karen Mixed Arts Studios workspace" className="rounded-xl shadow-elegant" loading="lazy" />
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 font-display text-4xl font-bold text-ink">From a single kiln in 2014.</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>What is now a multi-disciplinary studio began as a small ceramics kiln in a converted shed in Karen. Karen Mwangi, our founder, taught herself to throw on a wheel during a year away from corporate life — and never went back.</p>
              <p>Glass came next, then metal, then sculpture. Each discipline arrived with a different artist and a different story, but the same belief: that good handmade work has a place in modern East African life.</p>
              <p>Today the studio occupies a 600-square-metre workshop just minutes from the Karen Country Club, with a public gallery, a hot shop, a metal forge and three carving bays.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-art grid gap-12 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-10">
            <div className="flex size-12 items-center justify-center rounded-lg bg-gradient-gold text-ink"><Heart className="size-6" /></div>
            <h3 className="mt-6 font-display text-3xl font-bold text-ink">Our Mission</h3>
            <p className="mt-4 text-muted-foreground">To produce honest, original, handmade art — and to make the craft of making it visible, teachable and alive in Nairobi.</p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-10">
            <div className="flex size-12 items-center justify-center rounded-lg bg-gradient-gold text-ink"><Sparkles className="size-6" /></div>
            <h3 className="mt-6 font-display text-3xl font-bold text-ink">Our Vision</h3>
            <p className="mt-4 text-muted-foreground">A studio that becomes a landmark of East African craft — where collectors, students and curious visitors are all welcome and equally inspired.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-art">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">The Team</span>
            <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">Meet Our Artists</h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Amina Otieno", role: "Lead Glass Artist", img: art1 },
              { name: "Joseph Kariuki", role: "Sculpture Specialist", img: art4 },
              { name: "David Mwangi", role: "Metal Works Expert", img: art5 },
              { name: "Karen Mwangi", role: "Founder & Creative Director", img: studio },
            ].map((m) => (
              <div key={m.name} className="group overflow-hidden rounded-xl bg-white shadow-elegant">
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <img src={m.img} alt={m.name} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-display text-xl font-bold text-ink">{m.name}</h3>
                  <p className="mt-1 text-sm text-gold">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-art">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">A Studio You Can Trust</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, t: "Award-Winning", d: "Recognised by Kenya Art Society and Africa Design Awards." },
              { icon: Users, t: "8 Resident Artists", d: "One studio, many disciplines, deeply collaborative." },
              { icon: ShieldCheck, t: "Commission Guarantee", d: "Sketches, milestones and reviews before final delivery." },
              { icon: Leaf, t: "Sustainably Sourced", d: "Locally responsible materials and reclaimed metals." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-xl border border-border p-6">
                <Icon className="size-8 text-brown" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/contact" className="btn-primary">Visit the Studio</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-gradient-hero pb-16 pt-16 text-white md:pb-24 md:pt-20">
      <div className="container-art text-center">
        <span className="eyebrow !text-gold">{eyebrow}</span>
        <h1 className="mt-3 font-display text-5xl font-bold leading-tight md:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}