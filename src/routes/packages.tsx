import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/layout";
import { FilterBar } from "@/components/site/filter-bar";
import { packagesQuery, destinationsQuery } from "@/lib/content-queries";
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
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(packagesQuery),
    context.queryClient.ensureQueryData(destinationsQuery),
  ]),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: PackagesPage,
});

function nightsToNumber(s: string): number {
  const m = s?.match(/\d+/);
  return m ? Number(m[0]) : 0;
}

function PackagesPage() {
  const { data: packages } = useSuspenseQuery(packagesQuery);
  const { data: destinations } = useSuspenseQuery(destinationsQuery);
  const [query, setQuery] = useState("");
  const [dest, setDest] = useState("all");
  const [duration, setDuration] = useState("all");

  const destOptions = useMemo(() => {
    const slugs = new Set<string>();
    packages.forEach((p) => p.destinations?.forEach((s) => slugs.add(s)));
    const items = destinations
      .filter((d) => slugs.has(d.slug))
      .map((d) => ({ label: d.name, value: d.slug }));
    return [{ label: "All destinations", value: "all" }, ...items];
  }, [packages, destinations]);

  const durationOptions = [
    { label: "Any duration", value: "all" },
    { label: "1–3 nights", value: "short" },
    { label: "4–6 nights", value: "mid" },
    { label: "7+ nights", value: "long" },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((p) => {
      if (dest !== "all" && !p.destinations?.includes(dest)) return false;
      if (duration !== "all") {
        const n = nightsToNumber(p.nights);
        if (duration === "short" && !(n >= 1 && n <= 3)) return false;
        if (duration === "mid" && !(n >= 4 && n <= 6)) return false;
        if (duration === "long" && !(n >= 7)) return false;
      }
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.includes?.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [packages, query, dest, duration]);

  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="All-inclusive journeys, ready when you are."
        sub="Hotels, transfers, guides and the small details — already taken care of."
        image={hero}
      />
      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search packages by name or inclusion..."
        filters={[
          { label: "Destination", value: dest, onChange: setDest, options: destOptions },
          { label: "Duration", value: duration, onChange: setDuration, options: durationOptions },
        ]}
        resultCount={filtered.length}
        onReset={() => { setQuery(""); setDest("all"); setDuration("all"); }}
      />
      <section className="py-14 sm:py-20 bg-[image:var(--gradient-warm)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              No packages match your filters. Try broadening your search.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(p => (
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
          )}
        </div>
      </section>
    </>
  );
}
