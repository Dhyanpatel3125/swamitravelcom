import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Calendar, Check, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinationsQuery, packagesQuery } from "@/lib/content-queries";
import { resolveImage } from "@/lib/asset-resolver";

export const Route = createFileRoute("/destinations/$slug")({
  loader: async ({ params, context }) => {
    const destinations = await context.queryClient.ensureQueryData(destinationsQuery);
    await context.queryClient.ensureQueryData(packagesQuery);
    const destination = destinations.find(d => d.slug === params.slug);
    if (!destination) throw notFound();
    return { destination };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.destination;
    const title = d ? `${d.name} — Swami Tour & Travels` : "Destination — Swami Tour & Travels";
    const description = d?.description ?? "Explore handpicked destinations across India.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(d ? [{ property: "og:image", content: resolveImage(d.img) }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="pt-32 pb-20 text-center">
      <h1 className="font-display text-4xl font-bold">Destination not found</h1>
      <Link to="/destinations" className="text-primary mt-4 inline-block">Back to all destinations</Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="pt-32 pb-20 text-center">
      <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground mt-2">{error.message}</p>
      <button onClick={reset} className="text-primary mt-4">Try again</button>
    </div>
  ),
  component: DestinationDetail,
});

function DestinationDetail() {
  const { destination: d } = Route.useLoaderData();
  const { data: packages } = useSuspenseQuery(packagesQuery);
  const related = packages.filter(p => p.destinations.includes(d.slug));
  const heroImg = resolveImage(d.img);

  return (
    <>
      <section className="relative pt-16 min-h-[75svh] flex items-end overflow-hidden">
        <img src={heroImg} alt={d.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/40" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 w-full">
          <Link to="/destinations" className="text-xs uppercase tracking-[0.25em] text-[var(--gold)] font-semibold hover:underline">
            ← All Destinations
          </Link>
          <div className="mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest bg-white/15 backdrop-blur text-white px-3 py-1 rounded-full border border-white/20">
            {d.tag}
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold mt-4 text-white text-balance max-w-3xl">
            {d.name}
          </h1>
          <p className="mt-5 text-lg text-white/90 max-w-2xl leading-relaxed">{d.description}</p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm text-white/90">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2">
              <Calendar className="w-4 h-4 text-[var(--gold)]" /> Best time: {d.best_time}
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2">
              <MapPin className="w-4 h-4 text-[var(--gold)]" /> {d.days} · from {d.price}
            </div>
            {d.location && (
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2">
                <MapPin className="w-4 h-4 text-[var(--gold)]" /> {d.location}
              </div>
            )}
            {d.map_url && (
              <a href={d.map_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[var(--gold)] text-ink font-semibold rounded-full px-4 py-2 hover:brightness-110 transition">
                <MapPin className="w-4 h-4" /> Get Directions
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">About {d.name}</div>
            <h2 className="font-display text-4xl font-bold mt-3 text-balance">A journey, not a trip.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed text-lg">{d.about}</p>
            <Link to="/contact" className="inline-block mt-7">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-7 h-12">
                Plan {d.name} Trip <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Trip Highlights
            </div>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4">
              {d.highlights.map((h: string) => (
                <li key={h} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
                  <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Gallery</div>
          <h2 className="font-display text-4xl font-bold mt-3">A glimpse of {d.name}</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
            {d.gallery.map((img: string, i: number) => (
              <div key={i} className={`rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-[4/3]" : "aspect-square"}`}>
                <img src={resolveImage(img)} alt={`${d.name} ${i + 1}`} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {d.location && (
        <section className="pb-20 sm:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Location</div>
            <h2 className="font-display text-4xl font-bold mt-3">Where is {d.name}?</h2>
            <p className="mt-3 text-muted-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> {d.location}
            </p>
            <div className="mt-7 rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)]">
              <iframe
                title={`Map of ${d.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(d.location)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[320px] sm:h-[420px] border-0"
              />
            </div>
            {d.map_url && (
              <a href={d.map_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-primary hover:underline">
                <MapPin className="w-4 h-4" /> Open in Google Maps & get directions
              </a>
            )}
          </div>
        </section>
      )}



      <section className="py-20 sm:py-28 bg-[image:var(--gradient-warm)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Available Packages</div>
          <h2 className="font-display text-4xl font-bold mt-3 text-balance">Curated tours to {d.name}</h2>
          {related.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-card border border-border p-10 text-center">
              <p className="text-muted-foreground">We're building new packages for this destination — get in touch for a custom itinerary.</p>
              <Link to="/contact" className="inline-block mt-5">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-7">Request Custom Quote</Button>
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map(p => (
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
