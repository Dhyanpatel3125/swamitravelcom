import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { destinationsQuery } from "@/lib/content-queries";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/admin/destinations")({
  component: AdminDestinations,
});

function AdminDestinations() {
  const { data = [] } = useQuery(destinationsQuery);
  return (
    <ResourceManager
      title="Destinations"
      description="Edit the destinations shown across the website."
      table="destinations"
      invalidateKeys={[["destinations"]]}
      rows={data}
      primaryLabel={(d) => `${d.name} — ${d.tag}`}
      newDefaults={() => ({ sort_order: (data[data.length - 1]?.sort_order ?? 0) + 1, highlights: [], gallery: [] })}
      fields={[
        { key: "slug", label: "Slug (URL)", placeholder: "kerala", hint: "Lowercase, no spaces" },
        { key: "name", label: "Name", placeholder: "Kerala" },
        { key: "tag", label: "Short tag", placeholder: "Backwaters" },
        { key: "img", label: "Image filename", placeholder: "dest-kerala.jpg", hint: "Image must already exist in src/assets" },
        { key: "days", label: "Trip length", placeholder: "6 Days" },
        { key: "price", label: "From price", placeholder: "₹18,999" },
        { key: "description", label: "Short description", type: "textarea" },
        { key: "about", label: "About (long)", type: "textarea" },
        { key: "best_time", label: "Best time to visit", placeholder: "September to March" },
        { key: "highlights", label: "Highlights (JSON array)", type: "json", placeholder: '["Highlight one", "Highlight two"]' },
        { key: "gallery", label: "Gallery images (JSON array of filenames)", type: "json", placeholder: '["dest-kerala.jpg"]' },
        { key: "location", label: "Location (address)", placeholder: "Dwarka, Gujarat" },
        { key: "map_url", label: "Google Maps link", placeholder: "https://www.google.com/maps/search/?api=1&query=..." },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  );
}
