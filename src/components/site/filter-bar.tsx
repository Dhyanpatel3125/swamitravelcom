import { Search, X } from "lucide-react";

export type SelectFilter = {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (v: string) => void;
};

export function FilterBar({
  query,
  onQueryChange,
  placeholder = "Search...",
  filters = [],
  resultCount,
  onReset,
}: {
  query: string;
  onQueryChange: (v: string) => void;
  placeholder?: string;
  filters?: SelectFilter[];
  resultCount?: number;
  onReset?: () => void;
}) {
  const hasActive =
    query.length > 0 || filters.some((f) => f.value && f.value !== "all");

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 -mt-10 relative z-10">
      <div className="rounded-2xl bg-card border border-border shadow-[var(--shadow-warm)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={placeholder}
            className="w-full h-11 pl-9 pr-3 rounded-full bg-secondary/70 border border-border/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        <div className="flex flex-wrap gap-2 md:gap-3">
          {filters.map((f) => (
            <label key={f.label} className="flex items-center gap-2 text-xs">
              <span className="uppercase tracking-widest text-muted-foreground hidden sm:inline">
                {f.label}
              </span>
              <select
                value={f.value}
                onChange={(e) => f.onChange(e.target.value)}
                className="h-11 rounded-full bg-secondary/70 border border-border/60 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {hasActive && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="h-11 px-4 rounded-full text-xs uppercase tracking-widest text-muted-foreground hover:text-primary inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>
      {typeof resultCount === "number" && (
        <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </div>
      )}
    </div>
  );
}
