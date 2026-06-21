import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import {
  MapPin, Calendar, Users, Star, Plane, Compass, Shield, HeartHandshake,
  Phone, Mail, Send, ArrowRight, Menu, X,
} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import hero from "@/assets/hero-tajmahal.jpg";
import kerala from "@/assets/dest-kerala.jpg";
import rajasthan from "@/assets/dest-rajasthan.jpg";
import goa from "@/assets/dest-goa.jpg";
import ladakh from "@/assets/dest-ladakh.jpg";
import varanasi from "@/assets/dest-varanasi.jpg";
import andaman from "@/assets/dest-andaman.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swami Tour & Travels — Discover Incredible India" },
      { name: "description", content: "Curated tours across India — heritage, beaches, Himalayas and spiritual journeys. Hand-crafted itineraries since 2008." },
      { property: "og:title", content: "Swami Tour & Travels — Discover Incredible India" },
      { property: "og:description", content: "Curated tours across India — heritage, beaches, Himalayas and spiritual journeys." },
    ],
  }),
  component: Home,
});

const destinations = [
  { name: "Kerala", tag: "Backwaters", img: kerala, days: "6 Days", price: "₹18,999" },
  { name: "Rajasthan", tag: "Royal Heritage", img: rajasthan, days: "8 Days", price: "₹24,499" },
  { name: "Goa", tag: "Beach Escape", img: goa, days: "4 Days", price: "₹12,999" },
  { name: "Ladakh", tag: "Himalayan Magic", img: ladakh, days: "9 Days", price: "₹32,999" },
  { name: "Varanasi", tag: "Spiritual Journey", img: varanasi, days: "5 Days", price: "₹15,499" },
  { name: "Andaman", tag: "Island Paradise", img: andaman, days: "6 Days", price: "₹28,999" },
];

const packages = [
  {
    title: "Golden Triangle",
    desc: "Delhi · Agra · Jaipur — Heritage at its finest",
    nights: "6N / 7D", from: "₹19,999",
    includes: ["4★ Hotels", "Daily Breakfast", "AC Cab", "Taj Mahal Tour", "Local Guide"],
    badge: "Best Seller",
  },
  {
    title: "South India Splendor",
    desc: "Munnar · Thekkady · Alleppey · Kovalam",
    nights: "8N / 9D", from: "₹27,499",
    includes: ["Houseboat Stay", "Tea Plantation", "Spice Garden", "Beach Resort", "All Transfers"],
    badge: "Family Pick",
  },
  {
    title: "Himalayan Odyssey",
    desc: "Manali · Leh · Pangong · Nubra Valley",
    nights: "9N / 10D", from: "₹34,999",
    includes: ["SUV Travel", "Monastery Visits", "Camp Stay", "Oxygen Support", "Permits"],
    badge: "Adventure",
  },
];

const testimonials = [
  { name: "Priya & Arjun Sharma", trip: "Kerala Honeymoon", text: "Every detail was perfect — from the houseboat sunrise to the spice plantation tour. Swami Travels turned our honeymoon into magic." },
  { name: "Rakesh Mehta", trip: "Rajasthan Family Tour", text: "Brilliant planning. Our kids loved the camel safari and the team handled every hiccup before we even noticed. Booking again next year." },
  { name: "Anita Iyer", trip: "Ladakh Adventure", text: "Professional, warm, and incredibly well-organised. The guides knew every hidden viewpoint. A trip I'll remember forever." },
];

const formSchema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  destination: z.string().trim().min(2).max(80),
  travelers: z.string().trim().max(10),
  message: z.string().trim().max(800).optional().or(z.literal("")),
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Nav />
      <Hero />
      <Stats />
      <Destinations />
      <Packages />
      <Why />
      <Booking />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#destinations", label: "Destinations" },
    { href: "#packages", label: "Packages" },
    { href: "#about", label: "About" },
    { href: "#booking", label: "Book" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[image:var(--gradient-hero)] grid place-items-center text-primary-foreground">
            <Compass className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base">Swami</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground -mt-0.5">Tour &amp; Travels</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-foreground/80 hover:text-primary transition-colors">{l.label}</a>
          ))}
        </nav>
        <a href="#booking" className="hidden md:inline-flex">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-5">Plan My Trip</Button>
        </a>
        <button className="md:hidden p-2" onClick={() => setOpen(v => !v)} aria-label="Menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-5 py-4 flex flex-col gap-3">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1.5">{l.label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center pt-16 overflow-hidden">
      <img src={hero} alt="Taj Mahal at sunrise" width={1920} height={1080}
        className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full">
        <div className="max-w-2xl text-[var(--cream)]">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5">
            <Star className="w-3.5 h-3.5 fill-current" /> Trusted by 12,000+ travellers
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-bold mt-6 leading-[1.05] text-balance">
            Journeys that <em className="text-[var(--gold)] not-italic">awaken</em> the soul.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-xl">
            Hand-crafted tours across India — from the marble glow of Agra to the snow lines of Ladakh.
            Authentic experiences, seamless logistics, unforgettable memories.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#destinations">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-7 h-12 shadow-[var(--shadow-warm)]">
                Explore Destinations <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </a>
            <a href="#booking">
              <Button size="lg" variant="outline" className="rounded-full px-7 h-12 bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20 hover:text-white">
                Get Free Quote
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { k: "16+", v: "Years of Experience" },
    { k: "12K+", v: "Happy Travellers" },
    { k: "120+", v: "Destinations" },
    { k: "4.9★", v: "Google Rating" },
  ];
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(i => (
          <div key={i.v} className="text-center">
            <div className="font-display text-3xl sm:text-4xl font-bold text-primary">{i.k}</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{i.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">{eyebrow}</div>
      <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-balance">{title}</h2>
      {sub && <p className="text-muted-foreground mt-4 text-lg">{sub}</p>}
    </div>
  );
}

function Destinations() {
  return (
    <section id="destinations" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead eyebrow="Visit Places" title="Destinations worth the journey"
          sub="From sun-soaked beaches to Himalayan high passes — pick your next chapter." />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map(d => (
            <article key={d.name} className="group relative rounded-2xl overflow-hidden bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-all duration-500 hover:-translate-y-1">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={d.img} alt={d.name} loading="lazy" width={1024} height={1280}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-white/15 backdrop-blur text-white px-3 py-1 rounded-full border border-white/20">
                {d.tag}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[var(--gold)]" /> {d.name}
                </h3>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="opacity-80">{d.days} · from {d.price}</span>
                  <a href="#booking" className="inline-flex items-center gap-1 text-[var(--gold)] font-medium">
                    Explore <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section id="packages" className="py-24 sm:py-32 bg-[image:var(--gradient-warm)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead eyebrow="Tour Packages" title="Curated journeys, all-inclusive"
          sub="Fully-planned itineraries with hotels, transfers, guides and the small details that matter." />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {packages.map(p => (
            <div key={p.title} className="relative rounded-2xl bg-card border border-border p-7 flex flex-col shadow-[var(--shadow-soft)]">
              <span className="absolute -top-3 left-7 text-[10px] uppercase tracking-widest bg-primary text-primary-foreground px-3 py-1 rounded-full">{p.badge}</span>
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-primary">{p.from}</span>
                <span className="text-xs text-muted-foreground">/ person · {p.nights}</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.includes.map(i => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {i}
                  </li>
                ))}
              </ul>
              <a href="#booking" className="mt-7">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">Book This Tour</Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { icon: Shield, title: "Trusted Since 2008", desc: "16+ years crafting safe, memorable journeys for families and solo explorers alike." },
    { icon: HeartHandshake, title: "Personal Touch", desc: "Real humans plan your itinerary — no templates, just journeys that fit you." },
    { icon: Plane, title: "End-to-End Care", desc: "Flights, hotels, guides, transfers — everything handled, you just travel." },
    { icon: Users, title: "Expert Local Guides", desc: "Storytellers who turn monuments into memories with deep regional knowledge." },
  ];
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHead eyebrow="About Us" title="Travel, the Swami way"
            sub="We're a family-run travel house from India, building thoughtful trips for thoughtful travellers. Every itinerary is hand-stitched with the same care we'd give our own family vacation." />
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <span className="px-4 py-2 rounded-full bg-secondary border border-border">IATA Certified</span>
            <span className="px-4 py-2 rounded-full bg-secondary border border-border">24/7 Support</span>
            <span className="px-4 py-2 rounded-full bg-secondary border border-border">Best Price Guarantee</span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-card border border-border p-6 hover:border-primary/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary grid place-items-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold mt-4">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = formSchema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success(`Thank you, ${parsed.data.name}! Our team will reach out within 24 hours.`);
    }, 700);
  }

  return (
    <section id="booking" className="py-24 sm:py-32 bg-[var(--ink)] text-[var(--cream)] relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-2">
          <div className="text-xs uppercase tracking-[0.25em] text-[var(--gold)] font-semibold">Book Your Trip</div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-3 text-balance">Tell us your dream. We&apos;ll plan the rest.</h2>
          <p className="text-white/70 mt-5 leading-relaxed">
            Share a few details and a travel expert will respond within 24 hours with a personalised itinerary and quote — no obligation.
          </p>
          <div className="mt-8 space-y-3 text-sm text-white/85">
            <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-[var(--gold)]" /> +91 98765 43210</p>
            <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-[var(--gold)]" /> hello@swamitravels.com</p>
            <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[var(--gold)]" /> Jaipur · Delhi · Kochi</p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="lg:col-span-3 bg-white/[0.04] backdrop-blur border border-white/10 rounded-2xl p-7 grid sm:grid-cols-2 gap-5">
          <Field label="Full Name" name="name" placeholder="Your name" />
          <Field label="Email" name="email" type="email" placeholder="you@email.com" />
          <Field label="Phone" name="phone" placeholder="+91 …" />
          <Field label="Destination" name="destination" placeholder="e.g. Kerala" />
          <Field label="Travellers" name="travelers" type="number" placeholder="2" />
          <div className="flex flex-col gap-2">
            <Label htmlFor="date" className="text-white/80 text-xs uppercase tracking-wider">Preferred Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
              <Input id="date" name="date" type="date" className="bg-white/5 border-white/15 text-white pl-9 [color-scheme:dark]" />
            </div>
          </div>
          <div className="sm:col-span-2 flex flex-col gap-2">
            <Label htmlFor="message" className="text-white/80 text-xs uppercase tracking-wider">Your Message</Label>
            <Textarea id="message" name="message" rows={4} placeholder="Tell us about your trip…" maxLength={800}
              className="bg-white/5 border-white/15 text-white placeholder:text-white/40" />
          </div>
          <Button type="submit" disabled={submitting} size="lg"
            className="sm:col-span-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12 shadow-[var(--shadow-warm)]">
            {submitting ? "Sending…" : (<>Send Inquiry <Send className="ml-1 w-4 h-4" /></>)}
          </Button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name} className="text-white/80 text-xs uppercase tracking-wider">{label}</Label>
      <Input id={name} name={name} type={type} placeholder={placeholder} maxLength={255}
        className="bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:ring-[var(--gold)]" />
    </div>
  );
}

function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead eyebrow="Travellers Say" title="Memories shared, again and again" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <figure key={t.name} className="rounded-2xl bg-card border border-border p-7 shadow-[var(--shadow-soft)]">
              <div className="flex text-[var(--gold)]">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 font-display text-lg leading-relaxed">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t.trip}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 bg-secondary/50 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-3">
          <Phone className="w-6 h-6 text-primary" />
          <div>
            <div className="font-semibold">Call Us</div>
            <div className="text-sm text-muted-foreground">+91 98765 43210<br />Mon–Sun · 9am to 9pm</div>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-start gap-3">
          <Mail className="w-6 h-6 text-primary" />
          <div>
            <div className="font-semibold">Email</div>
            <div className="text-sm text-muted-foreground">hello@swamitravels.com<br />bookings@swamitravels.com</div>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-start gap-3">
          <MapPin className="w-6 h-6 text-primary" />
          <div>
            <div className="font-semibold">Visit Office</div>
            <div className="text-sm text-muted-foreground">21 Heritage Road, MI Road<br />Jaipur, Rajasthan 302001</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)]/80 py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[image:var(--gradient-hero)] grid place-items-center text-primary-foreground">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-bold text-[var(--cream)]">Swami Tour &amp; Travels</div>
            <div className="text-[10px] uppercase tracking-[0.18em] opacity-70">Discover Incredible India</div>
          </div>
        </div>
        <div className="text-xs opacity-70">© {new Date().getFullYear()} Swami Tour &amp; Travels. Crafted with care.</div>
      </div>
    </footer>
  );
}
