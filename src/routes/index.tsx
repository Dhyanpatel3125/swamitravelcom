import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Star, Shield, HeartHandshake, Plane, Users, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHead } from "@/components/site/layout";
import { destinationsQuery, testimonialsQuery, vehiclesQuery, publishedFeedbacksQuery } from "@/lib/content-queries";
import { resolveImage } from "@/lib/asset-resolver";
import hero from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swami Tour & Travels — Discover Incredible India" },
      { name: "description", content: "Hand-crafted tours across India — heritage, beaches, Himalayas and spiritual journeys. Trusted by 15,000+ travellers since 2008." },
      { property: "og:title", content: "Swami Tour & Travels — Discover Incredible India" },
      { property: "og:description", content: "Hand-crafted tours across India — heritage, beaches, Himalayas and spiritual journeys." },
      { property: "og:image", content: hero },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(destinationsQuery),
      context.queryClient.ensureQueryData(testimonialsQuery),
      context.queryClient.ensureQueryData(vehiclesQuery),
      context.queryClient.ensureQueryData(publishedFeedbacksQuery),
    ]),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedDestinations />
      <Why />
      <FleetPreview />
      <Reviews />
      <CustomerFeedback />
      <CTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-16 overflow-hidden">
      <img src={hero} alt="Scenic coastal road trip at sunset" width={1920} height={1080}
        className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full">
        <div className="max-w-2xl text-[var(--cream)]">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5">
            <Star className="w-3.5 h-3.5 fill-current" /> Trusted by 15,000+ travellers
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-bold mt-6 leading-[1.05] text-balance">
            Journeys that <em className="text-[var(--gold)] not-italic">awaken</em> the soul.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-xl">
            Hand-crafted tours across India — from the marble glow of Agra to the snow lines of Ladakh.
            Authentic experiences, seamless logistics, unforgettable memories.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/destinations">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-7 h-12 shadow-[var(--shadow-warm)]">
                Explore Destinations <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="rounded-full px-7 h-12 bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20 hover:text-white">
                Get Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { k: "16+", v: "Years of Experience" },
    { k: "15K+", v: "Happy Travellers" },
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

function FeaturedDestinations() {
  const { data: destinations } = useSuspenseQuery(destinationsQuery);
  const featured = destinations.slice(0, 3);
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHead eyebrow="Visit Places" title="Where shall we wander next?"
            sub="A taste of the destinations we love most." />
          <Link to="/destinations" className="text-primary font-medium inline-flex items-center gap-1 hover:underline">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(d => (
            <Link key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} className="group relative rounded-2xl overflow-hidden bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-all duration-500 hover:-translate-y-1 block">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={resolveImage(d.img)} alt={d.name} loading="lazy" width={1024} height={1280}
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
                <div className="mt-2 text-sm opacity-80">{d.days} · from {d.price}</div>
              </div>
            </Link>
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
    <section className="py-24 sm:py-32 bg-[image:var(--gradient-warm)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHead eyebrow="Why Swami" title="Travel, the Swami way"
            sub="We're a family-run travel house from India, building thoughtful trips for thoughtful travellers. Every itinerary is hand-stitched with the same care we'd give our own family vacation." />
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="px-4 py-2 rounded-full bg-card border border-border">IATA Certified</span>
            <span className="px-4 py-2 rounded-full bg-card border border-border">24/7 Support</span>
            <span className="px-4 py-2 rounded-full bg-card border border-border">Best Price Guarantee</span>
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

function FleetPreview() {
  const { data: vehicles } = useSuspenseQuery(vehiclesQuery);
  return (
    <section className="py-24 sm:py-32 bg-[image:var(--gradient-warm)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHead eyebrow="Our Fleet" title="Travel your way" sub="Well-maintained vehicles for every journey — compact, premium, or group travel." />
          <Link to="/fleet" className="text-primary font-medium inline-flex items-center gap-1 hover:underline">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {vehicles.map(v => (
            <Link key={v.slug} to="/fleet" className="group relative rounded-2xl overflow-hidden bg-card shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-warm)] transition-all duration-500 hover:-translate-y-1 block">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={resolveImage(v.img)} alt={v.name} loading="lazy" width={1024} height={768}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-white/15 backdrop-blur text-white px-3 py-1 rounded-full border border-white/20">
                {v.tag}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                  <Users className="w-5 h-5 text-[var(--gold)]" /> {v.name}
                </h3>
                <div className="mt-2 text-sm opacity-80 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> {v.seats} Seats · AC · All-India Permit
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead eyebrow="Travellers Say" title="Memories shared, again and again" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <figure key={t.id} className="rounded-2xl bg-card border border-border p-7 shadow-[var(--shadow-soft)]">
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

function CustomerFeedback() {
  const { data: feedbacks } = useSuspenseQuery(publishedFeedbacksQuery);
  return (
    <section className="py-24 sm:py-32 bg-secondary/40 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead eyebrow="Customer Feedback" title="Straight from our guests" />
        {feedbacks.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No customer feedback yet — be the first to share your journey.
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {feedbacks.slice(0, 6).map((f) => (
              <figure key={f.id} className="rounded-2xl bg-card border border-border p-7 shadow-[var(--shadow-soft)]">
                <div className="flex text-[var(--gold)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < f.rating ? "fill-current" : "opacity-25"}`} />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/80 whitespace-pre-line">{f.message}</blockquote>
                <figcaption className="mt-5 pt-5 border-t border-border">
                  <div className="font-semibold">{f.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 flex flex-wrap items-center gap-2">
                    {f.tour && <span>{f.tour}</span>}
                    {f.tour && f.location && <span>·</span>}
                    {f.location && <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {f.location}</span>}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link to="/feedback">Share your feedback <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


function CTA() {
  return (
    <section className="py-20 bg-[var(--ink)] text-[var(--cream)] relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-balance">Ready to start your story?</h2>
        <p className="mt-4 text-white/75 max-w-xl mx-auto">Tell us your dream trip. We&apos;ll send back a personalised itinerary within 24 hours.</p>
        <Link to="/contact" className="inline-block mt-8">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-12 shadow-[var(--shadow-warm)]">
            Plan My Trip <ArrowRight className="ml-1 w-4 h-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
