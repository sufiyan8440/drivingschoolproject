import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programs" },
  { to: "/vehicles", label: "Vehicles" },
  { to: "/instructors", label: "Instructors" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 glass border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-8 rounded-md gradient-brand grid place-items-center">
            <div className="size-3 rounded-full border-2 border-primary-foreground" />
          </div>
          <span className="font-semibold tracking-tight text-lg">Velocita Academy</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === l.to ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium px-4 py-2 rounded-md hover:bg-accent transition-colors"
          >
            Login
          </Link>
          <Link
            to="/contact"
            className="text-sm font-medium px-4 py-2 rounded-md bg-primary text-primary-foreground shadow-elegant hover:opacity-95 transition-opacity"
          >
            Book Trial
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-md hover:bg-accent"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-surface">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-sm font-medium py-2 text-foreground/80 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t flex gap-2">
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="flex-1 text-center text-sm font-medium px-4 py-2 rounded-md border"
              >
                Login
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex-1 text-center text-sm font-medium px-4 py-2 rounded-md bg-primary text-primary-foreground"
              >
                Book Trial
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
