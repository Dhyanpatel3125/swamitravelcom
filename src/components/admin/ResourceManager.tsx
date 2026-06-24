import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Pencil, X, Save } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";

export type FieldDef = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "json" | "checkbox";
  placeholder?: string;
  hint?: string;
};

export function ResourceManager<T extends { id: string }>({
  title,
  description,
  table,
  invalidateKeys,
  rows,
  fields,
  primaryLabel,
  newDefaults,
}: {
  title: string;
  description: string;
  table: string;
  invalidateKeys: string[][];
  rows: T[];
  fields: FieldDef[];
  primaryLabel: (row: T) => string;
  newDefaults: () => Partial<T>;
}) {
  const [editing, setEditing] = useState<Partial<T> | null>(null);
  const qc = useQueryClient();

  function invalidate() {
    invalidateKeys.forEach((k) => qc.invalidateQueries({ queryKey: k }));
  }

  async function save(row: Partial<T>) {
    // serialise json fields if user typed strings
    const payload: Record<string, unknown> = { ...row };
    for (const f of fields) {
      if (f.type === "json" && typeof payload[f.key] === "string") {
        try {
          payload[f.key] = JSON.parse(payload[f.key] as string);
        } catch {
          toast.error(`${f.label}: invalid JSON`);
          return;
        }
      }
      if (f.type === "number" && typeof payload[f.key] === "string") {
        payload[f.key] = payload[f.key] === "" ? null : Number(payload[f.key]);
      }
    }
    const { error } = await supabase.from(table as never).upsert(payload as never);
    if (error) return toast.error(error.message);
    invalidate();
    setEditing(null);
    toast.success("Saved");
  }

  async function remove(id: string) {
    if (!confirm("Delete this item?")) return;
    const { error } = await supabase.from(table as never).delete().eq("id", id);
    if (error) return toast.error(error.message);
    invalidate();
    toast.success("Deleted");
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl font-bold">{title}</h1>
          <p className="text-muted-foreground mt-1">{description}</p>
        </div>
        <Button onClick={() => setEditing(newDefaults())} className="rounded-full">
          <Plus className="w-4 h-4 mr-1" /> Add new
        </Button>
      </div>

      <div className="mt-6 space-y-3">
        {rows.length === 0 && (
          <div className="text-sm text-muted-foreground text-center py-10 border border-dashed rounded-lg">
            No items yet. Click "Add new" to create one.
          </div>
        )}
        {rows.map((row) => (
          <div key={row.id} className="flex items-center justify-between gap-3 rounded-lg border border-border p-4">
            <div className="font-medium truncate">{primaryLabel(row)}</div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={() => setEditing(row)}>
                <Pencil className="w-3.5 h-3.5 mr-1" /> Edit
              </Button>
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => remove(row.id)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <EditorDrawer
          fields={fields}
          value={editing}
          onCancel={() => setEditing(null)}
          onSave={save}
        />
      )}
    </div>
  );
}

function EditorDrawer<T extends { id?: string }>({
  fields,
  value,
  onCancel,
  onSave,
}: {
  fields: FieldDef[];
  value: Partial<T>;
  onCancel: () => void;
  onSave: (v: Partial<T>) => void | Promise<void>;
}) {
  const [draft, setDraft] = useState<Record<string, unknown>>(() => {
    const out: Record<string, unknown> = { ...(value as Record<string, unknown>) };
    for (const f of fields) {
      if (f.type === "json") out[f.key] = JSON.stringify(out[f.key] ?? [], null, 2);
    }
    return out;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end" onClick={onCancel}>
      <div className="w-full max-w-xl bg-background h-full overflow-y-auto border-l border-border" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">{value.id ? "Edit" : "New"}</h2>
          <Button variant="ghost" size="icon" onClick={onCancel}><X className="w-4 h-4" /></Button>
        </div>
        <div className="p-6 space-y-4">
          {fields.map((f) => (
            <div key={f.key} className="space-y-1.5">
              <Label htmlFor={f.key}>{f.label}</Label>
              {f.type === "textarea" ? (
                <Textarea id={f.key} rows={3} value={(draft[f.key] as string) ?? ""} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} placeholder={f.placeholder} />
              ) : f.type === "json" ? (
                <Textarea id={f.key} rows={6} className="font-mono text-xs" value={(draft[f.key] as string) ?? ""} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} placeholder={f.placeholder} />
              ) : f.type === "checkbox" ? (
                <input id={f.key} type="checkbox" checked={!!draft[f.key]} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.checked })} className="w-4 h-4" />
              ) : (
                <Input id={f.key} type={f.type === "number" ? "number" : "text"} value={(draft[f.key] as string | number) ?? ""} onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} placeholder={f.placeholder} />
              )}
              {f.hint && <p className="text-xs text-muted-foreground">{f.hint}</p>}
            </div>
          ))}
        </div>
        <div className="sticky bottom-0 bg-background border-t border-border px-6 py-4 flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={() => onSave(draft as Partial<T>)} className="rounded-full"><Save className="w-4 h-4 mr-1" /> Save</Button>
        </div>
      </div>
    </div>
  );
}
