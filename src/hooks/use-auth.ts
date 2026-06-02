import { useEffect, useState, useCallback } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "candidate";

export interface AuthState {
  session: Session | null;
  user: User | null;
  role: AppRole | null;
  loading: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    session: null,
    user: null,
    role: null,
    loading: true,
  });

  const loadRole = useCallback(async (userId: string): Promise<AppRole | null> => {
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .order("role", { ascending: true });
    if (!data || data.length === 0) return null;
    // Prefer admin if present
    if (data.some((r) => r.role === "admin")) return "admin";
    return (data[0].role as AppRole) ?? null;
  }, []);

  useEffect(() => {
    let active = true;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setState((s) => ({ ...s, session, user: session?.user ?? null }));
      if (session?.user) {
        // defer to avoid running supabase calls inside the callback
        setTimeout(async () => {
          const role = await loadRole(session.user.id);
          if (active) setState((s) => ({ ...s, role, loading: false }));
        }, 0);
      } else {
        setState((s) => ({ ...s, role: null, loading: false }));
      }
    });

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!active) return;
      setState((s) => ({ ...s, session, user: session?.user ?? null }));
      if (session?.user) {
        const role = await loadRole(session.user.id);
        if (active) setState((s) => ({ ...s, role, loading: false }));
      } else {
        setState((s) => ({ ...s, loading: false }));
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadRole]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  return { ...state, signOut };
}
