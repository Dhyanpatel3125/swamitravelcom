import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHead } from "@/components/site/layout";
import { vehiclesQuery } from "@/lib/content-queries";
import { resolveImage } from "@/lib/asset-resolver";
import fleetHero from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Our Fleet — Swami Tour & Travels" },
      { name: "description", content: "Well-maintained vehicles for every journey — Ertiga, Innova Crysta, and luxury tourist buses. Clean, safe, and driven by professionals." },
      { property: "og:title", content: "Our Fleet — Swami Tour & Travels" },
      { property: "og:description", content: "Well-maintained vehicles for every journey — Ertiga, Innova Crysta, and luxury tourist buses." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(vehiclesQuery),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: FleetPage,
});

function FleetPage() {
  const { data: vehicles } = useSuspenseQuery(vehiclesQuery);

  return (
    <>
      <PageHero
        eyebrow="Travel in Comfort"
        title="Our Fleet"
        sub="Clean, comfortable, and well-maintained vehicles for every kind of journey — from family getaways to large group tours."
        image={fleetHero}
      />
      <section className="py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHead eyebrow="Choose Your Ride" title="Vehicles that match every trip" />
            <div className="mt-14 grid md:grid-cols-3 gap-8">
              {vehicles.map(v => (

                <div key={v.slug} className="rounded-2xl bg-card border border-border overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-all duration-500 hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={resolveImage(v.img)} alt={v.name} loading="lazy" width={1024} height={768}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-primary font-semibold">{v.tag}</div>
                        <h3 className="font-display text-2xl font-bold mt-1">{v.name}</h3>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
                        <Users className="w-4 h-4" /> {v.seats}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{v.description}</p>
                    {(v.price_per_day || v.price_per_km) && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {v.price_per_day && (
                          <div className="rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5">
                            {v.price_per_day} <span className="opacity-70 font-normal">/ day</span>
                          </div>
                        )}
                        {v.price_per_km && (
                          <div className="rounded-full bg-secondary text-foreground/80 text-xs font-semibold px-3 py-1.5">
                            {v.price_per_km} <span className="opacity-70 font-normal">/ km</span>
                          </div>
                        )}
                      </div>
                    )}
                    <ul className="mt-4 space-y-1.5">
                      {v.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact" className="block mt-6">
                      <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Book This Vehicle <ArrowRight className="ml-1 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--ink)] text-[var(--cream)] relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-balance">Need a vehicle for your trip?</h2>
          <p className="mt-4 text-white/75 max-w-xl mx-auto">All vehicles come with experienced drivers, all-India permits, and 24/7 roadside support.</p>
          <Link to="/contact" className="inline-block mt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-12 shadow-[var(--shadow-warm)]">
              Request a Quote <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
