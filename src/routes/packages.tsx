import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/layout";
import { packages } from "@/components/site/data";
import hero from "@/assets/dest-rajasthan.jpg";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Tour Packages — Swami Tour & Travels" },
      { name: "description", content: "All-inclusive tour packages — Golden Triangle, Kerala honeymoon, Ladakh adventure, Rajasthan royale and more." },
      { property: "og:title", content: "Tour Packages — Swami Tour & Travels" },
      { property: "og:description", content: "All-inclusive tour packages across India." },
      { property: "og:image", content: hero },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="All-inclusive journeys, ready when you are."
        sub="Hotels, transfers, guides and the small details — already taken care of."
        image={hero}
      />
      <section className="py-20 sm:py-28 bg-[image:var(--gradient-warm)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map(p => (
            <div key={p.title} className="relative rounded-2xl bg-card border border-border p-7 flex flex-col shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-shadow">
              <span className="absolute -top-3 left-7 text-[10px] uppercase tracking-widest bg-primary text-primary-foreground px-3 py-1 rounded-full">{p.badge}</span>
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-primary">{p.from}</span>
                <span className="text-xs text-muted-foreground">/ person · {p.nights}</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm flex-1">
                {p.includes.map(i => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" /> {i}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-7">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">Book This Tour</Button>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
