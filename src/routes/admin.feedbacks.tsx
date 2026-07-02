import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Star, Check, EyeOff, Trash2, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { allFeedbacksQuery } from "@/lib/content-queries";

export const Route = createFileRoute("/admin/feedbacks")({
  component: AdminFeedbacks,
});

function AdminFeedbacks() {
  const { data = [] } = useQuery(allFeedbacksQuery);
  const qc = useQueryClient();

  async function togglePublish(id: string, published: boolean) {
    const { error } = await supabase.from("feedbacks" as never).update({ published: !published } as never).eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["feedbacks"] });
    toast.success(!published ? "Published" : "Hidden");
  }

  async function remove(id: string) {
    if (!confirm("Delete this feedback?")) return;
    const { error } = await supabase.from("feedbacks" as never).delete().eq("id", id);
    if (error) return toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["feedbacks"] });
    toast.success("Deleted");
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Customer Feedback</h1>
      <p className="text-muted-foreground mt-1">Review submissions and publish the ones you want visible on the site.</p>

      <div className="mt-6 space-y-4">
        {data.length === 0 && (
          <div className="text-sm text-muted-foreground text-center py-12 border border-dashed rounded-lg">
            No feedback submissions yet.
          </div>
        )}
        {data.map((f) => (
          <article key={f.id} className="rounded-xl border border-border p-5 bg-card">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2">
                  <div className="font-semibold">{f.name}</div>
                  {f.published ? (
                    <span className="text-[10px] uppercase tracking-widest bg-primary/10 text-primary px-2 py-0.5 rounded-full">Live</span>
                  ) : (
                    <span className="text-[10px] uppercase tracking-widest bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">Pending</span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mt-1">
                  {f.email && <span className="inline-flex items-center gap-1"><Mail className="w-3 h-3" /> {f.email}</span>}
                  {f.phone && <span className="inline-flex items-center gap-1"><Phone className="w-3 h-3" /> {f.phone}</span>}
                  {f.location && <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> {f.location}</span>}
                  {f.tour && <span>· {f.tour}</span>}
                  <span>· {new Date(f.created_at).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className={`w-4 h-4 ${n <= f.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />
                ))}
              </div>
            </div>
            <p className="text-sm text-foreground/80 mt-3 whitespace-pre-line leading-relaxed">{f.message}</p>
            <div className="mt-4 flex gap-2 justify-end">
              <Button size="sm" variant="outline" onClick={() => togglePublish(f.id, f.published)}>
                {f.published ? <><EyeOff className="w-3.5 h-3.5 mr-1" /> Unpublish</> : <><Check className="w-3.5 h-3.5 mr-1" /> Publish</>}
              </Button>
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => remove(f.id)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
