import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Linkedin, Music2, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { supabase } from "@/integrations/supabase/client";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState<null | "ok" | "err">(null);
  const s = useSiteSettings();

  const socials = [
    { icon: Facebook, label: "Facebook", href: s.facebook_url },
    { icon: Instagram, label: "Instagram", href: s.instagram_url },
    { icon: Music2, label: "TikTok", href: s.tiktok_url },
    { icon: Youtube, label: "YouTube", href: s.youtube_url },
    { icon: Linkedin, label: "LinkedIn", href: s.linkedin_url },
  ].filter((x) => x.href && x.href.trim() !== "");

  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const { error } = await supabase.from("newsletter_subscribers").insert({ email });
    if (error && !error.message.includes("duplicate")) {
      setDone("err");
    } else {
      setDone("ok");
      setEmail("");
    }
  };

  return (
    <footer className="bg-ink text-white/80">
      <div className="container-art grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            Karen<span className="text-gold">.</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed">
            A multi-disciplinary arts studio crafting glass, sculpture and metal works from the heart of Karen, Nairobi.
          </p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/about", "About Us"],
              ["/portfolio", "Portfolio"],
              ["/blog", "Blog"],
              ["/workshops", "Workshops"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-gold">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">Services</h4>
          <ul className="space-y-2 text-sm">
            {["Glass Blowing", "Sculptures", "Metal Works", "Art Workshops", "Corporate Projects", "Custom Commissions"].map((s) => (
              <li key={s}><Link to="/services" className="transition-colors hover:text-gold">{s}</Link></li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 text-gold" /><span>{s.contact_address}</span></li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 size-4 text-gold" /><a href={`tel:${s.contact_phone.replace(/\s/g, "")}`} className="hover:text-gold">{s.contact_phone}</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 size-4 text-gold" /><a href={`mailto:${s.contact_email}`} className="hover:text-gold">{s.contact_email}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">Newsletter</h4>
          <p className="mb-4 text-sm">Studio news, exhibitions and workshop releases — once a month.</p>
          <form
            onSubmit={onSubscribe}
            className="space-y-2"
          >
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
            />
            <button type="submit" className="btn-gold w-full">Subscribe</button>
            {done === "ok" && <p className="text-xs text-gold">Thank you — you're on the list.</p>}
            {done === "err" && <p className="text-xs text-red-400">Something went wrong. Please try again.</p>}
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-art flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/60 sm:flex-row">
          <p>© 2026 Karen Mixed Arts Studios. All rights reserved.</p>
          <p>Handmade in Karen, Nairobi.</p>
        </div>
      </div>
    </footer>
  );
}