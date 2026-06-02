import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  LayoutDashboard, Users, CalendarDays, CreditCard, ClipboardCheck,
  Award, BarChart3, Settings,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/admin")({
  beforeLoad: async () => {
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) throw redirect({ to: "/login" });
    const { data: roles } = await supabase
      .from("user_roles").select("role").eq("user_id", sess.session.user.id);
    if (!roles?.some((r) => r.role === "admin")) throw redirect({ to: "/portal" });
    return { user: sess.session.user };
  },
  component: AdminLayout,
});

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/candidates", label: "Candidates", icon: Users },
  { to: "/admin/slots", label: "Class Slots", icon: CalendarDays },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/tests", label: "Test Schedule", icon: ClipboardCheck },
  { to: "/admin/results", label: "Results", icon: Award },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

function AdminLayout() {
  const { user } = Route.useRouteContext();
  return (
    <DashboardShell links={links} brand="Velocita Admin" title="Operations Console" userLabel={user.email ?? "Admin"} />
  );
}
