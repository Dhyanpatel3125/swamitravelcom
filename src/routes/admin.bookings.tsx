import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingsQuery, type BookingRow } from "@/lib/content-queries";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Calendar, Users, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/bookings")({
  component: BookingsPage,
});

function BookingsPage() {
  const { data: bookings = [], isLoading } = useQuery(bookingsQuery);
  const qc = useQueryClient();

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase.from("bookings" as never).update({ status } as never).eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["bookings"] });
    toast.success("Updated");
  }

  async function remove(id: string) {
    if (!confirm("Delete this booking?")) return;
    const { error } = await supabase.from("bookings" as never).delete().eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["bookings"] });
    toast.success("Deleted");
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Bookings</h1>
      <p className="text-muted-foreground mt-1">Inquiries submitted through the contact form.</p>

      {isLoading ? <div className="mt-6 text-sm text-muted-foreground">Loading…</div> : (
        <div className="mt-6 space-y-4">
          {bookings.length === 0 && (
            <div className="text-sm text-muted-foreground text-center py-12 border border-dashed rounded-lg">No bookings yet.</div>
          )}
          {bookings.map((b: BookingRow) => (
            <article key={b.id} className="rounded-xl border border-border p-5">
              <header className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="font-display text-lg font-bold">{b.name}</h3>
                  <div className="text-xs text-muted-foreground mt-0.5">{new Date(b.created_at).toLocaleString()}</div>
                </div>
                <select value={b.status} onChange={(e) => updateStatus(b.id, e.target.value)}
                  className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="closed">Closed</option>
                </select>
              </header>
              <div className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> <a className="hover:underline" href={`mailto:${b.email}`}>{b.email}</a></div>
                {b.phone && <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> <a className="hover:underline" href={`tel:${b.phone}`}>{b.phone}</a></div>}
                {b.destination && <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {b.destination}</div>}
                {b.travel_date && <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {b.travel_date}</div>}
                {b.travelers && <div className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> {b.travelers} traveller(s)</div>}
              </div>
              {b.itinerary?.length > 0 && (
                <div className="mt-3 border-t border-border pt-3">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Itinerary</div>
                  <div className="mt-1.5 flex items-center gap-2 flex-wrap text-sm">
                    {b.itinerary.map((s, i) => (
                      <span key={`${s}-${i}`} className="flex items-center gap-2">
                        {i > 0 && <span className="text-muted-foreground">→</span>}
                        <span className="rounded-full bg-secondary px-3 py-1">{s}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {b.message && <p className="mt-3 text-sm text-muted-foreground whitespace-pre-wrap border-t border-border pt-3">{b.message}</p>}
              <div className="mt-4 flex justify-end">
                <Button variant="ghost" size="sm" onClick={() => remove(b.id)} className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
