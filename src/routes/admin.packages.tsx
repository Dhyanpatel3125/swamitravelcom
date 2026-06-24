import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { packagesQuery } from "@/lib/content-queries";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/admin/packages")({
  component: AdminPackages,
});

function AdminPackages() {
  const { data = [] } = useQuery(packagesQuery);
  return (
    <ResourceManager
      title="Tour Packages"
      description="Manage all-inclusive tour packages."
      table="packages"
      invalidateKeys={[["packages"]]}
      rows={data}
      primaryLabel={(p) => `${p.title} — ${p.nights}`}
      newDefaults={() => ({ sort_order: (data[data.length - 1]?.sort_order ?? 0) + 1, includes: [], destinations: [] })}
      fields={[
        { key: "title", label: "Title", placeholder: "Golden Triangle" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "nights", label: "Duration", placeholder: "6N / 7D" },
        { key: "from_price", label: "From price", placeholder: "₹19,999" },
        { key: "badge", label: "Badge (optional)", placeholder: "Best Seller" },
        { key: "includes", label: "Inclusions (JSON array)", type: "json", placeholder: '["4★ Hotels", "AC Cab"]' },
        { key: "destinations", label: "Linked destination slugs (JSON array)", type: "json", placeholder: '["kerala"]' },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  );
}
