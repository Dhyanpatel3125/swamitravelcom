import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { allTestimonialsQuery } from "@/lib/content-queries";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const Route = createFileRoute("/admin/testimonials")({
  component: AdminTestimonials,
});

function AdminTestimonials() {
  const { data = [] } = useQuery(allTestimonialsQuery);
  return (
    <ResourceManager
      title="Reviews"
      description="Manage traveller reviews shown on the homepage."
      table="testimonials"
      invalidateKeys={[["testimonials"], ["testimonials", "all"]]}
      rows={data}
      primaryLabel={(t) => `${t.name} — ${t.trip}${t.published ? "" : " (hidden)"}`}
      newDefaults={() => ({ sort_order: (data[data.length - 1]?.sort_order ?? 0) + 1, published: true })}
      fields={[
        { key: "name", label: "Traveller name", placeholder: "Priya Sharma" },
        { key: "trip", label: "Trip taken", placeholder: "Kerala Honeymoon" },
        { key: "text", label: "Review text", type: "textarea" },
        { key: "published", label: "Show on website", type: "checkbox" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  );
}
