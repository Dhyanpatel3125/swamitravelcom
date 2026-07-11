import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/layout";
import { FilterBar } from "@/components/site/filter-bar";
import { destinationsQuery } from "@/lib/content-queries";
import { resolveImage } from "@/lib/asset-resolver";
import hero from "@/assets/dest-kerala.jpg";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations — Swami Tour & Travels" },
      { name: "description", content: "Explore handpicked destinations across India — Kerala, Rajasthan, Goa, Ladakh, Varanasi, Andaman and more." },
      { property: "og:title", content: "Destinations — Swami Tour & Travels" },
      { property: "og:description", content: "Explore handpicked destinations across India." },
      { property: "og:image", content: hero },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(destinationsQuery),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: DestinationsPage,
});

function DestinationsPage() {
  const { data: destinations } = useSuspenseQuery(destinationsQuery);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  const typeOptions = useMemo(() => {
    const tags = Array.from(new Set(destinations.map((d) => d.tag).filter(Boolean)));
    return [{ label: "All types", value: "all" }, ...tags.map((t) => ({ label: t, value: t }))];
  }, [destinations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      if (type !== "all" && d.tag !== type) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.description?.toLowerCase().includes(q) ||
        d.tag?.toLowerCase().includes(q)
      );
    });
  }, [destinations, query, type]);

  return (
    <>
      <PageHero
        eyebrow="Visit Places"
        title="Every corner of India, beautifully curated."
        sub="Handpicked destinations, each with its own story, season and soul."
        image={hero}
      />
      <FilterBar
        query={query}
        onQueryChange={setQuery}
        placeholder="Search by city or destination..."
        filters={[{ label: "Type", value: type, onChange: setType, options: typeOptions }]}
        resultCount={filtered.length}
        onReset={() => { setQuery(""); setType("all"); }}
      />
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">
              No destinations match your search. Try clearing filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(d => (
                <article key={d.slug} className="group rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-all duration-500 hover:-translate-y-1 flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={resolveImage(d.img)} alt={d.name} loading="lazy" width={1024} height={768}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-white/85 backdrop-blur text-ink px-3 py-1 rounded-full">{d.tag}</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" /> {d.name}
                    </h3>
                    {d.location && (
                      <div className="mt-1 text-xs text-muted-foreground">{d.location}</div>
                    )}
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{d.description}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 gap-3">
                      <div className="text-sm">
                        <div className="font-semibold text-primary">{d.price}</div>
                        <div className="text-xs text-muted-foreground">{d.days}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        {d.map_url && (
                          <a href={d.map_url} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> Directions
                          </a>
                        )}
                        <Link to="/destinations/$slug" params={{ slug: d.slug }} className="text-sm font-medium text-primary inline-flex items-center gap-1 hover:underline">
                          Explore <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
