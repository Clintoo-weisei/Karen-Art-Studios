import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHeader } from "./about";
import art1 from "@/assets/art-1.jpg";
import art2 from "@/assets/art-2.jpg";
import art3 from "@/assets/art-3.jpg";
import art4 from "@/assets/art-4.jpg";
import art5 from "@/assets/art-5.jpg";
import art6 from "@/assets/art-6.jpg";
import studio from "@/assets/studio.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Karen Mixed Arts Studios" },
      { name: "description", content: "Glass blowing, sculpture, metal art, workshops, corporate projects and custom commissions." },
      { property: "og:title", content: "Services — Karen Mixed Arts Studios" },
      { property: "og:description", content: "Six disciplines under one roof in Karen, Nairobi." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    id: "glass",
    title: "Glass Blowing",
    description: "From decorative vessels to architectural lighting, our hot shop produces fully hand-blown glass in a Murano-meets-East-Africa style.",
    pricing: [
      ["Small vessel", "From KES 18,000"],
      ["Medium sculpture", "From KES 45,000"],
      ["Custom lighting", "From KES 80,000"],
    ],
    gallery: [art1, art6],
  },
  {
    id: "sculpture",
    title: "Sculptures",
    description: "Wood, stone and mixed-media sculpture from figurative to fully abstract — carved, joined, and finished entirely by hand.",
    pricing: [
      ["Wood (small)", "From KES 25,000"],
      ["Stone (medium)", "From KES 60,000"],
      ["Mixed media (large)", "From KES 150,000"],
    ],
    gallery: [art4, art5, art2],
  },
  {
    id: "metal",
    title: "Metal Works",
    description: "Decorative wall pieces, gates, railings and architectural fabrication using copper, brass, bronze and steel.",
    pricing: [
      ["Wall art", "From KES 22,000"],
      ["Custom fabrication", "Quote on brief"],
    ],
    gallery: [art3],
  },
  {
    id: "workshops",
    title: "Art Workshops",
    description: "Hands-on courses across glass, sculpture and metal. Small cohorts. Two tracks: beginner and advanced.",
    pricing: [
      ["Beginner (1 day)", "KES 6,500"],
      ["Beginner (weekend)", "KES 14,000"],
      ["Advanced track (4 weeks)", "KES 48,000"],
    ],
    gallery: [studio],
  },
  {
    id: "corporate",
    title: "Corporate Projects",
    description: "Large-scale installations for hotels, offices, malls and public spaces. From concept and engineering to install.",
    pricing: [["Project scoping", "Complimentary discovery call"]],
    gallery: [art6, art5],
  },
  {
    id: "commissions",
    title: "Custom Commissions",
    description: "An original piece designed for your space and story. Submit a brief and we will respond within 48 hours.",
    pricing: [["Initial concept", "Quoted per brief"]],
    gallery: [art2, art1],
  },
];

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Six Crafts, One Studio" subtitle="Whether for your home, your gallery or your boardroom — there is a discipline for it here." />

      <section className="section-pad bg-background">
        <div className="container-art space-y-20">
          {services.map((s, i) => (
            <div key={s.id} id={s.id} className={`grid items-start gap-12 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <div>
                <span className="eyebrow">Service {String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 font-display text-4xl font-bold text-ink md:text-5xl">{s.title}</h2>
                <p className="mt-5 text-lg text-muted-foreground">{s.description}</p>
                <div className="mt-8 rounded-lg border border-border bg-white p-6 shadow-elegant">
                  <h3 className="font-display text-xl font-bold text-ink">Pricing</h3>
                  <ul className="mt-4 space-y-3">
                    {s.pricing.map(([k, v]) => (
                      <li key={k} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0">
                        <span className="flex items-center gap-2 text-sm text-ink"><Check className="size-4 text-gold" /> {k}</span>
                        <span className="text-sm font-semibold text-brown">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="btn-primary mt-8">Request a Quote</Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {s.gallery.map((g, k) => (
                  <img key={k} src={g} alt={`${s.title} sample`} loading="lazy" className={`rounded-lg object-cover shadow-elegant ${k === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square"}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}