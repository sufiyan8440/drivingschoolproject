import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/results")({
  component: ResultsPage,
});

function ResultsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["test_results"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("test_results")
        .select("*, candidates(full_name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Test results</h2>
        <p className="text-sm text-muted-foreground">
          Pass / fail outcomes and remarks.
        </p>
      </div>
      <div className="rounded-2xl bg-surface border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-medium">Candidate</th>
                <th className="text-left px-5 py-3 font-medium">Result</th>
                <th className="text-left px-5 py-3 font-medium">Score</th>
                <th className="text-left px-5 py-3 font-medium">Remarks</th>
                <th className="text-left px-5 py-3 font-medium">Recorded</th>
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
                    No results recorded yet.
                  </td>
                </tr>
              )}
              {(data ?? []).map((r) => (
                <tr key={r.id} className="border-t hover:bg-accent/30">
                  <td className="px-5 py-3">
                    {(r.candidates as { full_name?: string } | null)
                      ?.full_name ?? "—"}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={
                        "px-2 py-0.5 rounded-full text-xs font-medium " +
                        (r.result === "pass"
                          ? "bg-success/15 text-success"
                          : "bg-destructive/15 text-destructive")
                      }
                    >
                      {r.result}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {r.score ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {r.remarks ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {new Date(r.created_at).toLocaleDateString()}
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
