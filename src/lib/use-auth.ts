import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      if (!mounted) return;
      setSession(s);
      if (s) {
        supabase
          .from("user_roles" as never)
          .select("role")
          .eq("user_id", s.user.id)
          .then(({ data }) => {
            if (!mounted) return;
            setIsAdmin(((data ?? []) as Array<{ role: string }>).some((r) => r.role === "admin"));
          });
      } else {
        setIsAdmin(false);
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setLoading(false);
      if (data.session) {
        supabase
          .from("user_roles" as never)
          .select("role")
          .eq("user_id", data.session.user.id)
          .then(({ data: roles }) => {
            if (!mounted) return;
            setIsAdmin(((roles ?? []) as Array<{ role: string }>).some((r) => r.role === "admin"));
          });
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return { session, isAdmin, loading };
}
