import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Settings</h2>
        <p className="text-sm text-muted-foreground">
          Workspace and account configuration.
        </p>
      </div>
      <div className="rounded-2xl bg-surface border p-5 space-y-3">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Signed in as" value={user?.email ?? "—"} />
          <Field label="User ID" value={user?.id ?? "—"} />
          <Field label="Brand" value="Velocita Driving Academy" />
          <Field label="Plan" value="Phase 1 — Foundation" />
        </div>
      </div>
      <div className="rounded-2xl bg-surface-muted border p-5 text-sm text-muted-foreground">
        Additional configuration (branding, instructors, batch templates,
        notifications) will land in a future phase.
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium break-all">{value}</p>
    </div>
  );
}
