import { Link, useRouterState, Outlet, useNavigate } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { LogOut, Bell } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export interface SidebarLink {
  to: string;
  label: string;
  icon: LucideIcon;
}

export function DashboardShell({
  links,
  brand,
  title,
  userLabel,
}: {
  links: SidebarLink[];
  brand: string;
  title: string;
  userLabel?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/login" });
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-sidebar text-sidebar-foreground">
        <div className="h-16 flex items-center gap-2 px-5 border-b border-sidebar-border">
          <div className="size-8 rounded-md bg-sidebar-primary grid place-items-center">
            <div className="size-3 rounded-full border-2 border-sidebar-primary-foreground" />
          </div>
          <span className="font-semibold tracking-tight">{brand}</span>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
                )}
              >
                <l.icon className="size-4" /> {l.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={handleLogout}
          className="m-3 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
        >
          <LogOut className="size-4" /> Logout
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-surface flex items-center justify-between px-6">
          <div>
            <p className="text-xs text-muted-foreground">{brand}</p>
            <h1 className="text-base font-semibold tracking-tight">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="size-9 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground">
              <Bell className="size-4" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-muted border">
              <div className="size-7 rounded-full gradient-brand grid place-items-center text-primary-foreground text-xs font-semibold">
                {(userLabel ?? "U").charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium">{userLabel ?? "User"}</span>
            </div>
            <button
              onClick={handleLogout}
              className="lg:hidden size-9 rounded-lg hover:bg-accent grid place-items-center text-muted-foreground"
              aria-label="Sign out"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden border-b bg-surface flex overflow-x-auto px-3 py-2 gap-1">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs whitespace-nowrap",
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                <l.icon className="size-3.5" /> {l.label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
