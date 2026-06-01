import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Clock, DollarSign, User, Flame, Hammer, Wrench } from "lucide-react";
import { PageHeader } from "./about";

export const Route = createFileRoute("/workshops")({
  head: () => ({
    meta: [
      { title: "Workshops — Karen Mixed Arts Studios" },
      { name: "description", content: "Glass, sculpture and metal art workshops in Karen, Nairobi. Beginner to advanced." },
      { property: "og:title", content: "Workshops — Karen Mixed Arts Studios" },
      { property: "og:description", content: "Hands-on art workshops in Nairobi." },
    ],
    links: [{ rel: "canonical", href: "/workshops" }],
  }),
  component: WorkshopsPage,
});

const upcoming = [
  { title: "Intro to Glass Blowing", date: "June 14, 2026", time: "10:00 – 16:00", cost: "KES 6,500", instructor: "Amina Otieno" },
  { title: "Weekend Sculpture Studio", date: "June 21 – 22, 2026", time: "09:00 – 17:00", cost: "KES 14,000", instructor: "Joseph Kariuki" },
  { title: "Advanced Metal Design", date: "July 5 – 26, 2026", time: "Saturdays, 13:00 – 17:00", cost: "KES 48,000", instructor: "David Mwangi" },
  { title: "Family Glass Day", date: "July 12, 2026", time: "10:00 – 14:00", cost: "KES 9,000", instructor: "Amina Otieno" },
];

function WorkshopsPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", workshop: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHeader eyebrow="Workshops" title="Learn at the Studio" subtitle="Small cohorts, real materials, working artists as teachers." />

      <section className="section-pad bg-background">
        <div className="container-art">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">Upcoming Workshops</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {upcoming.map((w) => (
              <div key={w.title} className="rounded-xl border border-border bg-white p-6 shadow-elegant transition-all hover:-translate-y-1 hover:border-gold">
                <h3 className="font-display text-2xl font-bold text-ink">{w.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><Calendar className="size-4 text-gold" /> {w.date}</li>
                  <li className="flex items-center gap-2"><Clock className="size-4 text-gold" /> {w.time}</li>
                  <li className="flex items-center gap-2"><DollarSign className="size-4 text-gold" /> {w.cost}</li>
                  <li className="flex items-center gap-2"><User className="size-4 text-gold" /> {w.instructor}</li>
                </ul>
                <a href="#book" onClick={() => setForm((f) => ({ ...f, workshop: w.title }))} className="btn-primary mt-6 w-full">Book This Workshop</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-art">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl text-center">Workshop Categories</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: Flame, t: "Glass Blowing", d: "From your first gather to a finished vessel." },
              { icon: Hammer, t: "Sculpture Basics", d: "Carving, forming and finishing wood and stone." },
              { icon: Wrench, t: "Metal Art Design", d: "Cutting, welding and patina techniques." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-xl border border-border bg-background p-6">
                <div className="flex size-12 items-center justify-center rounded-lg bg-gradient-gold text-ink"><Icon className="size-6" /></div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="section-pad bg-background">
        <div className="container-art max-w-3xl">
          <div className="rounded-2xl bg-white p-8 shadow-elegant md:p-12">
            <span className="eyebrow">Booking Form</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Reserve Your Seat</h2>
            {submitted ? (
              <p className="mt-6 rounded-md bg-gold/10 p-6 text-ink">Thank you! We've received your booking and will be in touch within 24 hours.</p>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); try { const all = JSON.parse(localStorage.getItem("km-bookings") || "[]"); all.push({ ...form, ts: Date.now() }); localStorage.setItem("km-bookings", JSON.stringify(all)); } catch {} }}
                className="mt-6 grid gap-4 sm:grid-cols-2"
              >
                <Field id="b-name" label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                <Field id="b-email" label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Field id="b-phone" label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                <div>
                  <label htmlFor="b-workshop" className="block text-sm font-medium text-ink">Workshop</label>
                  <select id="b-workshop" required value={form.workshop} onChange={(e) => setForm({ ...form, workshop: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-brown focus:outline-none">
                    <option value="">Choose…</option>
                    {upcoming.map((w) => <option key={w.title} value={w.title}>{w.title}</option>)}
                  </select>
                </div>
                <Field id="b-date" label="Preferred Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
                <div className="sm:col-span-2">
                  <label htmlFor="b-msg" className="block text-sm font-medium text-ink">Message</label>
                  <textarea id="b-msg" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-brown focus:outline-none" />
                </div>
                <button type="submit" className="btn-primary sm:col-span-2">Submit Booking</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ id, label, type = "text", value, onChange }: { id: string; label: string; type?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
      <input id={id} type={type} required value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-brown focus:outline-none" />
    </div>
  );
}