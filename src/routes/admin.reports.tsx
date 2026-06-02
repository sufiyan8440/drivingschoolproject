import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/reports")({
  component: ReportsPage,
});

function ReportsPage() {
  const { data } = useQuery({
    queryKey: ["reports"],
    queryFn: async () => {
      const [candidates, payments, tests, results] = await Promise.all([
        supabase.from("candidates").select("id, training_status, payment_status"),
        supabase.from("payments").select("amount, status"),
        supabase.from("driving_tests").select("id, status"),
        supabase.from("test_results").select("result"),
      ]);
      return {
        candidates: candidates.data ?? [],
        payments: payments.data ?? [],
        tests: tests.data ?? [],
        results: results.data ?? [],
      };
    },
  });

  const totalCandidates = data?.candidates.length ?? 0;
  const collected = (data?.payments ?? [])
    .filter((p) => p.status === "paid")
    .reduce((a, p) => a + Number(p.amount), 0);
  const pendingPay = (data?.payments ?? [])
    .filter((p) => p.status === "pending")
    .reduce((a, p) => a + Number(p.amount), 0);
  const passed = (data?.results ?? []).filter((r) => r.result === "pass").length;
  const failed = (data?.results ?? []).filter((r) => r.result === "fail").length;
  const passRate =
    passed + failed > 0
      ? Math.round((passed / (passed + failed)) * 100)
      : 0;

  const cards = [
    { label: "Total candidates", value: totalCandidates },
    { label: "Revenue collected", value: `$${collected.toLocaleString()}` },
    { label: "Pending payments", value: `$${pendingPay.toLocaleString()}` },
    { label: "Tests scheduled", value: data?.tests.length ?? 0 },
    { label: "Pass rate", value: `${passRate}%` },
    { label: "Tests passed / failed", value: `${passed} / ${failed}` },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Reports</h2>
        <p className="text-sm text-muted-foreground">
          High-level snapshot across operations.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="p-5 rounded-2xl bg-surface border">
            <p className="text-xs text-muted-foreground">{c.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">
              {c.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
