import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";


const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/fleet", label: "Fleet" },
  { to: "/packages", label: "Packages" },
  { to: "/feedback", label: "Feedback" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/85 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Swami Tour & Travels"
            width={1024}
            height={1024}
            className="h-9 w-auto rounded-md object-contain"
          />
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
            <img
              src={logo}
              alt="Swami Tour & Travels"
              width={1024}
              height={1024}
              className="h-10 w-auto rounded-md object-contain"
            />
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
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10 pt-6 border-t border-white/10 text-xs opacity-70 flex flex-wrap items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} Swami Tour &amp; Travels. Crafted with care.</span>
        <Link to="/auth" className="hover:text-[var(--cream)] opacity-60 hover:opacity-100">Owner login</Link>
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

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918140210704?text=Hi%20Swami%20Tour%20%26%20Travels%2C%20I%20would%20like%20to%20plan%20a%20trip."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[var(--whatsapp)] hover:bg-[var(--whatsapp-dark)] text-white pl-4 pr-5 py-3 shadow-lg transition-all hover:scale-105 active:scale-95"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 5.763h-.004c-1.297 0-2.57-.343-3.678-.988l-.263-.157-2.736.718.73-2.672-.173-.274A6.59 6.59 0 0 1 5.64 11.79c0-3.639 2.962-6.599 6.601-6.599 1.763 0 3.42.687 4.666 1.933a6.56 6.56 0 0 1 1.933 4.666c0 3.639-2.961 6.598-6.6 6.598M12.24 2.002C6.623 2.002 2.101 6.523 2.101 12.14c0 1.988.526 3.93 1.522 5.633L2 22l4.344-1.593A9.79 9.79 0 0 0 12.24 22.001c5.616 0 10.138-4.521 10.138-10.138C22.378 6.246 17.856 2.002 12.24 2.002" />
      </svg>
      <span className="text-sm font-semibold hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
