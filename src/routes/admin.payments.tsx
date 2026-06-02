import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/payments")({
  component: PaymentsPage,
});

function PaymentsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["payments"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("payments")
        .select("*, candidates(full_name, email)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const total = (data ?? [])
    .filter((p) => p.status === "paid")
    .reduce((acc, p) => acc + Number(p.amount), 0);
  const pending = (data ?? [])
    .filter((p) => p.status === "pending")
    .reduce((acc, p) => acc + Number(p.amount), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Payments</h2>
        <p className="text-sm text-muted-foreground">
          Track collections and outstanding balances.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-surface border">
          <p className="text-xs text-muted-foreground">Total collected</p>
          <p className="mt-2 text-2xl font-semibold">${total.toLocaleString()}</p>
        </div>
        <div className="p-5 rounded-2xl bg-surface border">
          <p className="text-xs text-muted-foreground">Pending</p>
          <p className="mt-2 text-2xl font-semibold">${pending.toLocaleString()}</p>
        </div>
      </div>
      <div className="rounded-2xl bg-surface border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-medium">Candidate</th>
                <th className="text-left px-5 py-3 font-medium">Amount</th>
                <th className="text-left px-5 py-3 font-medium">Method</th>
                <th className="text-left px-5 py-3 font-medium">Receipt</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
                <th className="text-left px-5 py-3 font-medium">Paid at</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td className="px-5 py-3" colSpan={6}>
                    <Skeleton className="h-6 w-full" />
                  </td>
                </tr>
              )}
              {!isLoading && (data ?? []).length === 0 && (
                <tr>
                  <td
                    className="px-5 py-10 text-center text-muted-foreground"
                    colSpan={6}
                  >
                    No payments recorded yet.
                  </td>
                </tr>
              )}
              {(data ?? []).map((p) => {
                const c = p.candidates as
                  | { full_name?: string; email?: string }
                  | null;
                return (
                  <tr key={p.id} className="border-t hover:bg-accent/30">
                    <td className="px-5 py-3">
                      <div className="font-medium">{c?.full_name ?? "—"}</div>
                      <div className="text-xs text-muted-foreground">
                        {c?.email}
                      </div>
                    </td>
                    <td className="px-5 py-3">${Number(p.amount).toLocaleString()}</td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {p.method ?? "—"}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {p.receipt_number ?? "—"}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={
                          "px-2 py-0.5 rounded-full text-xs font-medium " +
                          (p.status === "paid"
                            ? "bg-success/15 text-success"
                            : "bg-warning/15 text-warning-foreground")
                        }
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {p.paid_at
                        ? new Date(p.paid_at).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
