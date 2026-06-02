import { createFileRoute } from "@tanstack/react-router";
import { Users, CreditCard, Clock, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

const stats = [
  { label: "Total Candidates", value: "248", change: "+12 this week", icon: Users },
  { label: "Total Revenue", value: "$84,320", change: "+8.4% MoM", icon: CreditCard },
  { label: "Pending Payments", value: "$3,940", change: "14 candidates", icon: AlertCircle },
  { label: "Upcoming Tests", value: "32", change: "Next 7 days", icon: Clock },
];

const recent = [
  { name: "Priya Ramesh", phone: "+1 555 0101", vehicle: "Sedan", payment: "Paid", test: "Apr 12", status: "In progress" },
  { name: "James Kim", phone: "+1 555 0102", vehicle: "Automatic", payment: "Pending", test: "Apr 18", status: "Enrolled" },
  { name: "Aisha Malik", phone: "+1 555 0103", vehicle: "SUV", payment: "Paid", test: "Apr 22", status: "Completed" },
  { name: "Liam Chen", phone: "+1 555 0104", vehicle: "Hatchback", payment: "Paid", test: "Apr 28", status: "In progress" },
];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-5 rounded-2xl bg-surface border shadow-elegant">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.change}</p>
              </div>
              <div className="size-10 rounded-lg bg-primary/10 grid place-items-center">
                <s.icon className="size-5 text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-surface border overflow-hidden">
        <div className="p-5 border-b flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Recent Candidates</h3>
            <p className="text-xs text-muted-foreground">Latest enrollments and updates</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-medium">Candidate</th>
                <th className="text-left px-5 py-3 font-medium">Phone</th>
                <th className="text-left px-5 py-3 font-medium">Vehicle</th>
                <th className="text-left px-5 py-3 font-medium">Payment</th>
                <th className="text-left px-5 py-3 font-medium">Test Date</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((r) => (
                <tr key={r.name} className="border-t hover:bg-accent/30">
                  <td className="px-5 py-3 font-medium">{r.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{r.phone}</td>
                  <td className="px-5 py-3 text-muted-foreground">{r.vehicle}</td>
                  <td className="px-5 py-3">
                    <span className={"px-2 py-0.5 rounded-full text-xs font-medium " + (r.payment === "Paid" ? "bg-success/15 text-success" : "bg-warning/15 text-warning-foreground")}>{r.payment}</span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{r.test}</td>
                  <td className="px-5 py-3 text-muted-foreground">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-surface-muted border">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Phase 1 ready.</strong> Candidate CRUD, slot/payment/test management, and reports come in Phase 2.
        </p>
      </div>
    </div>
  );
}
