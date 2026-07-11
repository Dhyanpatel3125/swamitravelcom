import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/layout";
import { packagesQuery } from "@/lib/content-queries";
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
  loader: ({ context }) => context.queryClient.ensureQueryData(packagesQuery),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: PackagesPage,
});

function PackagesPage() {
  const { data: packages } = useSuspenseQuery(packagesQuery);

  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="All-inclusive journeys, ready when you are."
        sub="Hotels, transfers, guides and the small details — already taken care of."
        image={hero}
      />
      <section className="py-14 sm:py-20 bg-[image:var(--gradient-warm)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map(p => (

                <div key={p.id} className="relative rounded-2xl bg-card border border-border p-7 flex flex-col shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-shadow">
                  {p.badge && <span className="absolute -top-3 left-7 text-[10px] uppercase tracking-widest bg-primary text-primary-foreground px-3 py-1 rounded-full">{p.badge}</span>}
                  <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5">{p.description}</p>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-primary">{p.from_price}</span>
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
        </div>
      </section>
    </>
  );
}

