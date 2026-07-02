import { createFileRoute, Link, Outlet, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/use-auth";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Inbox, Map, Package, Bus, MessageSquareQuote, Star, LogOut, Loader2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({ meta: [{ title: "Admin — Swami Tour & Travels" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const navItems: Array<{ to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean }> = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/bookings", label: "Bookings", icon: Inbox },
  { to: "/admin/feedbacks", label: "Feedback", icon: Star },
  { to: "/admin/destinations", label: "Destinations", icon: Map },
  { to: "/admin/packages", label: "Packages", icon: Package },
  { to: "/admin/vehicles", label: "Fleet", icon: Bus },
  { to: "/admin/testimonials", label: "Reviews", icon: MessageSquareQuote },
];

function AdminLayout() {
  const { session, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !session) navigate({ to: "/auth" });
  }, [loading, session, navigate]);

  if (loading || !session) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen pt-24 px-5 text-center">
        <h1 className="font-display text-3xl font-bold">Not authorised</h1>
        <p className="text-muted-foreground mt-2">Your account doesn't have admin access.</p>
        <Button className="mt-6 rounded-full" onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/auth" }); }}>
          Sign out
        </Button>
      </div>
    );
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.invalidate();
    navigate({ to: "/auth" });
  }

  return (
    <div className="min-h-screen pt-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid lg:grid-cols-[220px_1fr] gap-8">
        <aside className="space-y-1">
          <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold mb-3">Owner Panel</div>
          {navItems.map(({ to, label, icon: Icon, exact }) => (
            <Link key={to} to={to}
              activeOptions={{ exact: !!exact }}
              activeProps={{ className: "bg-primary/10 text-primary" }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-foreground/80 hover:bg-primary/5 hover:text-primary transition-colors">
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
          <button onClick={signOut} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-foreground/80 hover:bg-destructive/10 hover:text-destructive transition-colors w-full mt-4">
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </aside>
        <main className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-[var(--shadow-soft)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
