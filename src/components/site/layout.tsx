import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Compass, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/85 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[image:var(--gradient-hero)] grid place-items-center text-primary-foreground">
            <Compass className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base">Swami</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground -mt-0.5">Tour &amp; Travels</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className="text-foreground/80 hover:text-primary transition-colors"
              activeProps={{ className: "text-primary font-semibold" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden md:inline-flex">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-5">Plan My Trip</Button>
        </Link>
        <button className="md:hidden p-2" onClick={() => setOpen(v => !v)} aria-label="Menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-5 py-4 flex flex-col gap-3">
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-1.5">{l.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)]/80 py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[image:var(--gradient-hero)] grid place-items-center text-primary-foreground">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-[var(--cream)]">Swami Tour &amp; Travels</div>
              <div className="text-[10px] uppercase tracking-[0.18em] opacity-70">Discover Incredible India</div>
            </div>
          </div>
          <p className="text-xs opacity-70 mt-4 max-w-xs leading-relaxed">
            Hand-crafted journeys across India, planned by people who love to travel as much as you do.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[var(--gold)] mb-3">Explore</div>
          <ul className="space-y-2 text-sm">
            {links.map(l => (
              <li key={l.to}><Link to={l.to} className="hover:text-[var(--cream)]">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-[var(--gold)] mb-3">Contact</div>
          <ul className="space-y-2 text-sm opacity-90">
            <li>+91 81402 10704</li>
            <li>dhyanpatel3125@gmail.com</li>
            <li>Gyanam Homes, Bharat Petroleum, Dabhoi Ring Road</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t border-white/10 text-xs opacity-70 text-center">
        © {new Date().getFullYear()} Swami Tour &amp; Travels. Crafted with care.
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, sub, image }: { eyebrow: string; title: string; sub: string; image: string }) {
  return (
    <section className="relative pt-16 min-h-[55svh] flex items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-black/50" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 w-full">
        <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">{eyebrow}</div>
        <h1 className="font-display text-5xl sm:text-6xl font-bold mt-3 text-balance max-w-3xl">{title}</h1>
        <p className="mt-4 text-lg text-foreground/80 max-w-2xl">{sub}</p>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">{eyebrow}</div>
      <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-balance">{title}</h2>
      {sub && <p className="text-muted-foreground mt-4 text-lg">{sub}</p>}
    </div>
  );
}
