import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  LayoutDashboard, CalendarDays, CreditCard, ClipboardCheck,
  Award, Bell, BookOpen,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/portal")({
  beforeLoad: async () => {
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) throw redirect({ to: "/login" });
    return { user: sess.session.user };
  },
  component: PortalLayout,
});

const links = [
  { to: "/portal", label: "Overview", icon: LayoutDashboard },
  { to: "/portal/classes", label: "My Classes", icon: CalendarDays },
  { to: "/portal/payments", label: "Payments", icon: CreditCard },
  { to: "/portal/test", label: "Driving Test", icon: ClipboardCheck },
  { to: "/portal/results", label: "Results", icon: Award },
  { to: "/portal/lessons", label: "Lessons", icon: BookOpen },
  { to: "/portal/notifications", label: "Notifications", icon: Bell },
];

function PortalLayout() {
  const { user } = Route.useRouteContext();
  return (
    <DashboardShell links={links} brand="Student Portal" title="My Training" userLabel={user.email ?? "Student"} />
  );
}
