import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { bookingsQuery, destinationsQuery, packagesQuery, vehiclesQuery, allTestimonialsQuery } from "@/lib/content-queries";
import { Inbox, Map, Package, Bus, MessageSquareQuote, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const bookings = useQuery(bookingsQuery);
  const destinations = useQuery(destinationsQuery);
  const packages = useQuery(packagesQuery);
  const vehicles = useQuery(vehiclesQuery);
  const testimonials = useQuery(allTestimonialsQuery);

  const newBookings = (bookings.data ?? []).filter(b => b.status === "new").length;

  const stats = [
    { label: "New Bookings", value: newBookings, total: bookings.data?.length ?? 0, icon: Inbox, to: "/admin/bookings" },
    { label: "Destinations", value: destinations.data?.length ?? 0, icon: Map, to: "/admin/destinations" },
    { label: "Packages", value: packages.data?.length ?? 0, icon: Package, to: "/admin/packages" },
    { label: "Vehicles", value: vehicles.data?.length ?? 0, icon: Bus, to: "/admin/vehicles" },
    { label: "Reviews", value: testimonials.data?.length ?? 0, icon: MessageSquareQuote, to: "/admin/testimonials" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Welcome back</h1>
      <p className="text-muted-foreground mt-1">Here's what's happening with your travel business.</p>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map(s => (
          <Link key={s.label} to={s.to} className="rounded-xl border border-border p-5 hover:border-primary/40 hover:bg-primary/5 transition-colors block">
            <div className="flex items-center justify-between">
              <s.icon className="w-5 h-5 text-primary" />
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="mt-3 font-display text-3xl font-bold">{s.value}{s.total ? <span className="text-base text-muted-foreground">/{s.total}</span> : null}</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl font-bold">Recent inquiries</h2>
        <div className="mt-4 space-y-2">
          {(bookings.data ?? []).slice(0, 5).map(b => (
            <div key={b.id} className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <div className="font-semibold">{b.name} <span className="text-xs text-muted-foreground">· {b.destination ?? "—"}</span></div>
                <div className="text-xs text-muted-foreground">{b.email} {b.phone ? `· ${b.phone}` : ""}</div>
              </div>
              <div className="text-xs text-muted-foreground">{new Date(b.created_at).toLocaleDateString()}</div>
            </div>
          ))}
          {(bookings.data ?? []).length === 0 && (
            <div className="text-sm text-muted-foreground text-center py-8 border border-dashed rounded-lg">No bookings yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
