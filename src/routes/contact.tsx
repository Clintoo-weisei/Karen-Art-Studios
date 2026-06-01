import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin, Music2 } from "lucide-react";
import { PageHeader } from "./about";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Karen Mixed Arts Studios" },
      { name: "description", content: "Visit, call or write to Karen Mixed Arts Studios in Karen, Nairobi." },
      { property: "og:title", content: "Contact — Karen Mixed Arts Studios" },
      { property: "og:description", content: "Get in touch with the studio." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const s = useSiteSettings();

  const socials = [
    { icon: Facebook, label: "Facebook", href: s.facebook_url },
    { icon: Instagram, label: "Instagram", href: s.instagram_url },
    { icon: Music2, label: "TikTok", href: s.tiktok_url },
    { icon: Youtube, label: "YouTube", href: s.youtube_url },
    { icon: Linkedin, label: "LinkedIn", href: s.linkedin_url },
  ].filter((x) => x.href && x.href.trim() !== "");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const { error: err } = await supabase.from("contact_messages").insert(form);
    if (err) setError("Could not send. Please try again.");
    else setSent(true);
  };

  return (
    <>
      <PageHeader eyebrow="Contact" title="Visit, Call or Write" subtitle="We respond to every enquiry within 48 hours." />

      <section className="section-pad bg-background">
        <div className="container-art grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-ink">Karen Mixed Arts Studios</h2>
            <ul className="mt-6 space-y-4 text-ink">
              <li className="flex gap-3"><MapPin className="mt-1 size-5 text-gold" /><div><div className="font-semibold">Address</div><div className="text-muted-foreground">{s.contact_address}</div></div></li>
              <li className="flex gap-3"><Phone className="mt-1 size-5 text-gold" /><div><div className="font-semibold">Phone</div><a href={`tel:${s.contact_phone.replace(/\s/g, "")}`} className="text-muted-foreground hover:text-brown">{s.contact_phone}</a></div></li>
              <li className="flex gap-3"><Mail className="mt-1 size-5 text-gold" /><div><div className="font-semibold">Email</div><a href={`mailto:${s.contact_email}`} className="text-muted-foreground hover:text-brown">{s.contact_email}</a></div></li>
            </ul>

            <h3 className="mt-10 font-display text-xl font-bold text-ink">Follow the Studio</h3>
            {socials.length > 0 && (
              <div className="mt-4 flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex size-11 items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:border-gold hover:text-gold">
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            )}

            <div className="mt-10 overflow-hidden rounded-xl border border-border">
              <iframe
                title="Studio location map"
                src="https://www.google.com/maps?q=Karen,+Nairobi,+Kenya&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-elegant md:p-10">
            <h2 className="font-display text-3xl font-bold text-ink">Send a Message</h2>
            {sent ? (
              <p className="mt-6 rounded-md bg-gold/10 p-6 text-ink">Thanks for reaching out! We'll be in touch shortly.</p>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                {([
                  ["c-name", "Name", "text", "name"],
                  ["c-email", "Email", "email", "email"],
                  ["c-subject", "Subject", "text", "subject"],
                ] as const).map(([id, label, type, key]) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
                    <input id={id} type={type} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-brown focus:outline-none" />
                  </div>
                ))}
                <div>
                  <label htmlFor="c-message" className="block text-sm font-medium text-ink">Message</label>
                  <textarea id="c-message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-brown focus:outline-none" />
                </div>
                <button type="submit" className="btn-primary w-full">Send Message</button>
                {error && <p className="text-sm text-red-600">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}