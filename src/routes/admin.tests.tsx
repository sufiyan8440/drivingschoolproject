import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/tests")({
  component: TestsPage,
});

function TestsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["driving_tests"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("driving_tests")
        .select("*, candidates(full_name)")
        .order("test_date", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Test schedule</h2>
        <p className="text-sm text-muted-foreground">
          Upcoming and past driving tests.
        </p>
      </div>
      <div className="rounded-2xl bg-surface border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-medium">Date</th>
                <th className="text-left px-5 py-3 font-medium">Time</th>
                <th className="text-left px-5 py-3 font-medium">Candidate</th>
                <th className="text-left px-5 py-3 font-medium">Test center</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td className="px-5 py-3" colSpan={5}>
                    <Skeleton className="h-6 w-full" />
                  </td>
                </tr>
              )}
              {!isLoading && (data ?? []).length === 0 && (
                <tr>
                  <td
                    className="px-5 py-10 text-center text-muted-foreground"
                    colSpan={5}
                  >
                    No tests scheduled yet.
                  </td>
                </tr>
              )}
              {(data ?? []).map((t) => (
                <tr key={t.id} className="border-t hover:bg-accent/30">
                  <td className="px-5 py-3">{t.test_date}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {t.test_time ?? "—"}
                  </td>
                  <td className="px-5 py-3">
                    {(t.candidates as { full_name?: string } | null)
                      ?.full_name ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {t.test_center ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {t.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
