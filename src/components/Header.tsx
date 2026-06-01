import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blog", label: "Blog" },
  { to: "/workshops", label: "Workshops" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const settings = useSiteSettings();
  const sticky = settings.sticky_header;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${sticky ? "fixed" : "absolute"} inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || !sticky ? "bg-background/95 shadow-elegant backdrop-blur" : "bg-background/30 backdrop-blur-sm"
      }`}
    >
      <div className="container-art flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" aria-label="Karen Mixed Arts Studios — Home">
          <span className="font-display text-2xl font-bold text-brown">
            Karen<span className="text-gold">.</span>
          </span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/70 sm:block">
            Mixed Arts Studios
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-brown after:scale-x-100" }}
              inactiveProps={{ className: "text-ink/80 hover:text-brown" }}
              className="relative px-4 py-2 text-sm font-medium transition-colors after:absolute after:bottom-1 after:left-4 after:right-4 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="ml-4 inline-flex items-center rounded-md border border-brown px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brown transition-colors hover:bg-brown hover:text-white">
            Contact
          </Link>
          <Link to="/workshops" className="btn-gold ml-2 !px-5 !py-2.5 !text-xs">
            Book Now
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-background lg:hidden animate-fade-up"
          aria-label="Mobile"
        >
          <div className="container-art flex flex-col py-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-brown" }}
                className="border-b border-border/50 py-3 text-base font-medium text-ink/80"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 inline-flex items-center justify-center rounded-md border border-brown px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brown">
              Contact Us
            </Link>
            <Link to="/workshops" onClick={() => setOpen(false)} className="btn-gold mt-3">
              Book Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}