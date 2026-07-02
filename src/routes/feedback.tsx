import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Star, Loader2, Quote, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PageHero } from "@/components/site/layout";
import { publishedFeedbacksQuery, packagesQuery } from "@/lib/content-queries";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";
import hero from "@/assets/dest-kerala.jpg";

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Tour Feedback & Reviews — Swami Tour & Travels" },
      { name: "description", content: "Share your experience with Swami Tour & Travels and read what fellow travellers say about our tours across India." },
      { property: "og:title", content: "Tour Feedback & Reviews — Swami Tour & Travels" },
      { property: "og:description", content: "Real reviews from real travellers." },
      { property: "og:image", content: hero },
    ],
  }),
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(publishedFeedbacksQuery),
    context.queryClient.ensureQueryData(packagesQuery),
  ]),
  errorComponent: ({ error }) => <div className="pt-32 text-center">{error.message}</div>,
  notFoundComponent: () => <div className="pt-32 text-center">Not found</div>,
  component: FeedbackPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(200).optional().or(z.literal("")),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  tour: z.string().trim().max(120).optional().or(z.literal("")),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  rating: z.number().int().min(1, "Choose a rating").max(5),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(1200),
});

function FeedbackPage() {
  const { data: feedbacks } = useSuspenseQuery(publishedFeedbacksQuery);
  const { data: packages } = useSuspenseQuery(packagesQuery);

  return (
    <>
      <PageHero
        eyebrow="Your Voice Matters"
        title="Tour Feedback & Reviews"
        sub="Tell us about your journey with Swami Tour & Travels — your words help other travellers pick their next adventure."
        image={hero}
      />
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Share your experience</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">Leave a feedback</h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              Your review is moderated before it appears publicly. It usually takes a few hours.
            </p>
            <FeedbackForm packages={packages.map((p) => p.title)} />
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">What travellers say</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">Recent reviews</h2>
            <div className="mt-8 space-y-5">
              {feedbacks.length === 0 && (
                <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                  No public reviews yet. Be the first to share your experience!
                </div>
              )}
              {feedbacks.map((f) => (
                <article key={f.id} className="rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-soft)]">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <div className="font-display text-lg font-bold">{f.name}</div>
                      {(f.tour || f.location) && (
                        <div className="text-xs text-muted-foreground mt-0.5 flex flex-wrap items-center gap-2">
                          {f.tour && <span>{f.tour}</span>}
                          {f.tour && f.location && <span>·</span>}
                          {f.location && (
                            <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {f.location}</span>
                          )}
                        </div>
                      )}
                    </div>
                    <Stars value={f.rating} />
                  </div>
                  <div className="mt-4 flex gap-3">
                    <Quote className="w-5 h-5 text-primary/40 shrink-0" />
                    <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">{f.message}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Stars({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          className={onChange ? "transition-transform hover:scale-110" : "cursor-default"}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
        >
          <Star className={`w-5 h-5 ${n <= value ? "fill-primary text-primary" : "text-muted-foreground/40"}`} />
        </button>
      ))}
    </div>
  );
}

function FeedbackForm({ packages }: { packages: string[] }) {
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = { ...Object.fromEntries(fd.entries()), rating };
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("feedbacks" as never).insert({
      name: parsed.data.name,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      tour: parsed.data.tour || null,
      location: parsed.data.location || null,
      rating: parsed.data.rating,
      message: parsed.data.message,
    } as never);
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit — please try again");
      return;
    }
    toast.success("Thank you! Your feedback is submitted for review.");
    form.reset();
    setRating(5);
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-2xl bg-card border border-border p-6 shadow-[var(--shadow-soft)]">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="name" label="Your name" required />
        <Field name="phone" label="Phone (optional)" />
      </div>
      <Field name="email" label="Email (optional)" type="email" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="tour">Tour taken (optional)</Label>
          <select id="tour" name="tour" className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm">
            <option value="">Select a tour…</option>
            {packages.map((p) => <option key={p} value={p}>{p}</option>)}
            <option value="Custom tour">Custom / other</option>
          </select>
        </div>
        <Field name="location" label="Your location" placeholder="City, State" />
      </div>
      <div className="space-y-1.5">
        <Label>Rating</Label>
        <div className="flex items-center gap-3">
          <Stars value={rating} onChange={setRating} />
          <span className="text-sm text-muted-foreground">{rating} / 5</span>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Your feedback</Label>
        <Textarea id="message" name="message" rows={5} required placeholder="How was your journey with us?" />
      </div>
      <Button type="submit" disabled={submitting} className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
        {submitting ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Submitting…</> : "Submit feedback"}
      </Button>
    </form>
  );
}

function Field({ name, label, type = "text", required, placeholder }: { name: string; label: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}{required && <span className="text-destructive"> *</span>}</Label>
      <Input id={name} name={name} type={type} required={required} placeholder={placeholder} />
    </div>
  );
}
