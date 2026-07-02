import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { vehiclesQuery } from "@/lib/content-queries";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/admin/vehicles")({
  component: AdminVehicles,
});

function AdminVehicles() {
  const { data = [] } = useQuery(vehiclesQuery);
  return (
    <ResourceManager
      title="Fleet"
      description="Manage the vehicles shown on the Fleet page."
      table="vehicles"
      invalidateKeys={[["vehicles"]]}
      rows={data}
      primaryLabel={(v) => `${v.name} — ${v.seats} seats`}
      newDefaults={() => ({ sort_order: (data[data.length - 1]?.sort_order ?? 0) + 1, features: [] })}
      fields={[
        { key: "slug", label: "Slug", placeholder: "ertiga" },
        { key: "name", label: "Name", placeholder: "Maruti Ertiga" },
        { key: "tag", label: "Tag", placeholder: "Compact MPV" },
        { key: "img", label: "Image filename", placeholder: "fleet-ertiga.jpg" },
        { key: "seats", label: "Seats", placeholder: "6 + 1" },
        { key: "price_per_day", label: "Price per day", placeholder: "₹2,800" },
        { key: "price_per_km", label: "Price per km", placeholder: "₹12" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "features", label: "Features (JSON array)", type: "json", placeholder: '["Air Conditioning", "Music System"]' },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  );
}
