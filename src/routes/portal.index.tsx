import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Trophy, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/portal/")({
  component: PortalDashboard,
});

function PortalDashboard() {
  const { user } = Route.useRouteContext() as { user: { email?: string | null } };
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl gradient-brand text-primary-foreground shadow-elegant">
        <p className="text-xs uppercase tracking-widest opacity-80">Welcome back</p>
        <h2 className="text-2xl font-semibold tracking-tight mt-1">{user.email ?? "Student"}</h2>
        <p className="text-sm opacity-90 mt-2 max-w-md">You have <strong>3 sessions</strong> scheduled this week. Keep the momentum going!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CheckCircle2} label="Completed Classes" value="14 / 20" />
        <StatCard icon={Clock} label="Hours Practiced" value="22.5" />
        <StatCard icon={Calendar} label="Next Class" value="Tue, 14:00" />
        <StatCard icon={Trophy} label="Mock Score" value="92%" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-surface border">
          <h3 className="font-semibold mb-1">Training Progress</h3>
          <p className="text-xs text-muted-foreground mb-5">Lessons completed across all modules</p>
          {[
            { name: "Beginner", pct: 100 },
            { name: "Intermediate", pct: 80 },
            { name: "Road Safety", pct: 65 },
            { name: "Parking", pct: 50 },
            { name: "Highway", pct: 20 },
          ].map((m) => (
            <div key={m.name} className="mb-4">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium">{m.name}</span>
                <span className="text-muted-foreground">{m.pct}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full gradient-brand" style={{ width: `${m.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-surface border space-y-4">
          <h3 className="font-semibold">Upcoming</h3>
          {[
            { d: "Tue", t: "14:00", i: "Marcus C." },
            { d: "Thu", t: "10:30", i: "Sarah J." },
            { d: "Sat", t: "09:00", i: "Marcus C." },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-surface-muted">
              <div className="size-10 rounded-lg bg-primary/10 grid place-items-center text-primary text-xs font-semibold">
                {s.d}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{s.t}</p>
                <p className="text-xs text-muted-foreground">{s.i}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-surface-muted border">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Phase 1 ready.</strong> Real classes, payments, tests and re-test requests come in Phase 3 — wired to your live data.
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="p-5 rounded-2xl bg-surface border">
      <div className="size-10 rounded-lg bg-primary/10 grid place-items-center mb-3">
        <Icon className="size-5 text-primary" />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-xl font-semibold tracking-tight mt-1">{value}</p>
    </div>
  );
}
