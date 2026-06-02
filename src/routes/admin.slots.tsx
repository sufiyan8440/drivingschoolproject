import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/slots")({
  component: SlotsPage,
});

function SlotsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["class_slots"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("class_slots")
        .select("*, candidates(full_name)")
        .order("slot_date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Class slots</h2>
        <p className="text-sm text-muted-foreground">
          Practical class bookings across instructors and vehicles.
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
                <th className="text-left px-5 py-3 font-medium">Instructor</th>
                <th className="text-left px-5 py-3 font-medium">Vehicle</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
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
                    No slots scheduled yet.
                  </td>
                </tr>
              )}
              {(data ?? []).map((s) => (
                <tr key={s.id} className="border-t hover:bg-accent/30">
                  <td className="px-5 py-3">{s.slot_date}</td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {s.start_time}
                    {s.end_time ? ` – ${s.end_time}` : ""}
                  </td>
                  <td className="px-5 py-3">
                    {(s.candidates as { full_name?: string } | null)
                      ?.full_name ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {s.instructor_name ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {s.vehicle ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {s.status}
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
