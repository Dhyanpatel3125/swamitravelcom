import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Calendar, MapPin, Mail, Phone, Clock, MessageCircle, Loader2, Car, Route as RouteIcon, Plus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PageHero } from "@/components/site/layout";
import { packagesQuery, vehiclesQuery } from "@/lib/content-queries";
import { supabase } from "@/integrations/supabase/client";
import hero from "@/assets/dest-varanasi.jpg";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book — Swami Tour & Travels" },
      { name: "description", content: "Plan your trip with Swami Tour & Travels. Share your details and a travel expert will craft a personalised itinerary within 24 hours." },
      { property: "og:title", content: "Contact & Book — Swami Tour & Travels" },
      { property: "og:description", content: "Plan your trip with Swami Tour & Travels." },
      { property: "og:image", content: hero },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(packagesQuery),
      context.queryClient.ensureQueryData(vehiclesQuery),
    ]),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: ContactPage,
});

const formSchema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  destination: z.string().trim().min(2, "Tell us where you'd like to go").max(80),
  package: z.string().trim().max(80).optional().or(z.literal("")),
  vehicle: z.string().trim().max(120).optional().or(z.literal("")),
  trip_type: z.string().trim().max(40).optional().or(z.literal("")),
  travelers: z.string().trim().max(10),
  date: z.string().trim().max(20),
  message: z.string().trim().max(800).optional().or(z.literal("")),
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan With Us"
        title="Let's plan your perfect journey."
        sub="Share a few details — we'll save your inquiry and open WhatsApp to follow up instantly."
        image={hero}
      />
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-12">
          <aside className="lg:col-span-2 space-y-8">
            <InfoCard icon={Phone} title="Call us" lines={["+91 81402 10704"]} />
            <InfoCard icon={Mail} title="Email" lines={["dhyanpatel3125@gmail.com"]} />
            <InfoCard icon={MapPin} title="Visit office" lines={["Gyanam Homes", "Bharat Petroleum, Dabhoi Ring Road"]} />
            <InfoCard icon={Clock} title="Hours" lines={["Mon – Sun", "9:00 am – 9:00 pm IST"]} />
          </aside>
          <BookingForm />
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)]">
            <div className="p-5 flex items-center justify-between gap-4 flex-wrap bg-card">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Find us</div>
                <div className="font-display text-xl font-bold mt-1">Gyanam Homes, Bharat Petroleum, Dabhoi Ring Road</div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bharat+Petroleum+Dabhoi+Ring+Road+Vadodara"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <MapPin className="w-4 h-4" /> Open in Google Maps
              </a>
            </div>
            <iframe
              title="Swami Tour & Travels office location"
              src="https://www.google.com/maps?q=Bharat+Petroleum+Dabhoi+Ring+Road+Vadodara&output=embed"
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 block w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: typeof Phone; title: string; lines: string[] }) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="font-display text-lg font-bold">{title}</div>
        <div className="text-sm text-muted-foreground mt-1 leading-relaxed">
          {lines.map(l => <div key={l}>{l}</div>)}
        </div>
      </div>
    </div>
  );
}

function BookingForm() {
  const [submitting, setSubmitting] = useState(false);
  const [stops, setStops] = useState<string[]>(["", ""]);

  const stopLabel = (i: number) => (i === 0 ? "Pickup location" : i === stops.length - 1 ? "Drop location" : `Stop ${i}`);
  const updateStop = (i: number, v: string) => setStops((s) => s.map((x, j) => (j === i ? v : x)));
  const addStop = () => setStops((s) => (s.length >= 8 ? s : [...s.slice(0, -1), "", s[s.length - 1]]));
  const removeStop = (i: number) => setStops((s) => (s.length <= 2 ? s : s.filter((_, j) => j !== i)));


  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd.entries());
    const parsed = formSchema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }

    const d = parsed.data;
    setSubmitting(true);

    const travelers = d.travelers ? parseInt(d.travelers, 10) : null;
    const itinerary = stops.map((s) => s.trim().slice(0, 120)).filter(Boolean);
    const { error } = await supabase.from("bookings" as never).insert({
      name: d.name,
      email: "not-provided@swamitours.in",
      phone: d.phone,
      destination: d.destination,
      travel_date: d.date || null,
      travelers: Number.isFinite(travelers) ? travelers : null,
      itinerary,
      message: [
        d.package ? `Package: ${d.package}` : null,
        d.vehicle ? `Vehicle: ${d.vehicle}` : null,
        d.trip_type ? `Trip type: ${d.trip_type}` : null,
        d.message,
      ].filter(Boolean).join("\n\n") || null,
    } as never);
    setSubmitting(false);

    if (error) {
      toast.error("Couldn't send inquiry. Please try again.");
      return;
    }

    const text = [
      "Hi Swami Tour & Travels, I would like to book a trip.",
      `Name: ${d.name}`,
      
      `Phone: ${d.phone}`,
      d.package ? `Package: ${d.package}` : null,
      d.vehicle ? `Vehicle: ${d.vehicle}` : null,
      d.trip_type ? `Trip type: ${d.trip_type}` : null,
      `Destination: ${d.destination}`,
      itinerary.length ? `Itinerary: ${itinerary.join(" → ")}` : null,
      d.travelers ? `Travelers: ${d.travelers}` : null,
      d.date ? `Preferred Date: ${d.date}` : null,
      d.message ? `Message: ${d.message}` : null,
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/918140210704?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    form.reset();
    setStops(["", ""]);
    toast.success(`Inquiry saved, ${d.name}! Opening WhatsApp…`);
  }

  return (
    <form onSubmit={onSubmit} className="lg:col-span-3 bg-card border border-border rounded-2xl p-7 grid sm:grid-cols-2 gap-5 shadow-[var(--shadow-soft)]">
      <Field label="Full Name" name="name" placeholder="Your name" />
      
      <Field label="Phone" name="phone" placeholder="+91 81402 10704" />
      <Field label="Destination" name="destination" placeholder="e.g. Kerala" />
      <PackageSelect />
      <Field label="Travelers" name="travelers" type="number" placeholder="2" />
      <div className="flex flex-col gap-2">
        <Label htmlFor="date" className="text-xs uppercase tracking-wider text-muted-foreground">Preferred Date</Label>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input id="date" name="date" type="date" className="pl-9" />
        </div>
      </div>

      <div className="sm:col-span-2 rounded-xl border border-border bg-secondary/30 p-5 grid sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2 flex items-center gap-2">
          <Car className="w-4 h-4 text-primary" />
          <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Car inquiry</div>
        </div>
        <VehicleSelect />
        <SelectField
          label="Trip Type"
          name="trip_type"
          options={["One way", "Round trip", "Local (8hr / 80km)", "Outstation multi-day", "Airport transfer"]}
          placeholder="Select trip type (optional)"
        />
        <p className="sm:col-span-2 text-xs text-muted-foreground">
          Pick a vehicle and trip type and we'll share the exact per-day / per-km fare on WhatsApp.
        </p>
      </div>

      <div className="sm:col-span-2 rounded-xl border border-border bg-secondary/30 p-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <RouteIcon className="w-4 h-4 text-primary" />
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Itinerary</div>
          </div>
          <button type="button" onClick={addStop} disabled={stops.length >= 8}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline disabled:opacity-50 disabled:no-underline">
            <Plus className="w-4 h-4" /> Add stop
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {stops.map((stop, i) => (
            <div key={i} className="flex items-end gap-2">
              <div className="flex-1 flex flex-col gap-2">
                <Label htmlFor={`stop-${i}`} className="text-xs uppercase tracking-wider text-muted-foreground">{stopLabel(i)}</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id={`stop-${i}`}
                    value={stop}
                    onChange={(e) => updateStop(i, e.target.value)}
                    maxLength={120}
                    className="pl-9"
                    placeholder={i === 0 ? "e.g. Vadodara Railway Station" : i === stops.length - 1 ? "e.g. Dwarka Temple" : "e.g. Somnath"}
                  />
                </div>
              </div>
              <Button type="button" variant="ghost" size="icon" onClick={() => removeStop(i)} disabled={stops.length <= 2}
                aria-label={`Remove ${stopLabel(i)}`} className="text-muted-foreground hover:text-destructive shrink-0">
                <X className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Add every pickup, sightseeing stop and drop point in travel order — we'll quote the full route.
        </p>
      </div>



      <div className="sm:col-span-2 flex flex-col gap-2">
        <Label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">Your Message</Label>
        <Textarea id="message" name="message" rows={4} placeholder="Tell us about your trip…" maxLength={800} />
      </div>
      <Button type="submit" size="lg" disabled={submitting}
        className="sm:col-span-2 bg-[var(--whatsapp)] hover:bg-[var(--whatsapp-dark)] text-white rounded-full h-12 shadow-[var(--shadow-soft)]">
        {submitting ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Sending…</> : <>Send Inquiry <MessageCircle className="ml-2 w-4 h-4" /></>}
      </Button>
    </form>
  );
}

function PackageSelect() {
  const { data: packages } = useSuspenseQuery(packagesQuery);
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="package" className="text-xs uppercase tracking-wider text-muted-foreground">Package</Label>
      <div className="relative">
        <select
          id="package"
          name="package"
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
        >
          <option value="">Select a package (optional)</option>
          {packages.map((p) => (
            <option key={p.id} value={p.title}>
              {p.title} — {p.nights}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function VehicleSelect() {
  const { data: vehicles } = useSuspenseQuery(vehiclesQuery);
  return (
    <SelectField
      label="Vehicle"
      name="vehicle"
      placeholder="Select a vehicle (optional)"
      options={vehicles.map((v) =>
        [v.name, v.seats, v.price_per_day ? `${v.price_per_day}/day` : null].filter(Boolean).join(" — "),
      )}
    />
  );
}

function SelectField({ label, name, options, placeholder }: { label: string; name: string; options: string[]; placeholder: string }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name} className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="relative">
        <select
          id={name}
          name={name}
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 appearance-none"
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    </div>
  );
}



function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name} className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Input id={name} name={name} type={type} placeholder={placeholder} maxLength={255} />
    </div>
  );
}
