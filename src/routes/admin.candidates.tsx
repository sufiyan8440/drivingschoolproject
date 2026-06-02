import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, Search, Loader2, Copy } from "lucide-react";
import {
  createCandidate,
  deleteCandidate,
  listCandidates,
} from "@/lib/candidates.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/candidates")({
  component: CandidatesPage,
});

interface FormState {
  full_name: string;
  email: string;
  date_of_birth: string;
  phone: string;
  gender: string;
  address: string;
  vehicle_type: string;
  license_type: string;
  batch_timing: string;
  joining_date: string;
  payment_amount: string;
  instructor_name: string;
  notes: string;
}

const emptyForm: FormState = {
  full_name: "",
  email: "",
  date_of_birth: "",
  phone: "",
  gender: "",
  address: "",
  vehicle_type: "",
  license_type: "",
  batch_timing: "",
  joining_date: "",
  payment_amount: "0",
  instructor_name: "",
  notes: "",
};

function CandidatesPage() {
  const list = useServerFn(listCandidates);
  const create = useServerFn(createCandidate);
  const remove = useServerFn(deleteCandidate);
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [createdCreds, setCreatedCreds] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const { data: candidates, isLoading } = useQuery({
    queryKey: ["candidates"],
    queryFn: () => list(),
  });

  const createMut = useMutation({
    mutationFn: async () =>
      create({
        data: {
          full_name: form.full_name,
          email: form.email,
          date_of_birth: form.date_of_birth,
          phone: form.phone || null,
          gender: form.gender || null,
          address: form.address || null,
          vehicle_type: form.vehicle_type || null,
          license_type: form.license_type || null,
          batch_timing: form.batch_timing || null,
          joining_date: form.joining_date || null,
          payment_amount: Number(form.payment_amount) || 0,
          instructor_name: form.instructor_name || null,
          notes: form.notes || null,
        },
      }),
    onSuccess: (res) => {
      toast.success("Candidate created");
      setCreatedCreds({ email: res.email, password: res.password });
      setForm(emptyForm);
      setOpen(false);
      qc.invalidateQueries({ queryKey: ["candidates"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteMut = useMutation({
    mutationFn: async (id: string) => remove({ data: { id } }),
    onSuccess: () => {
      toast.success("Candidate removed");
      qc.invalidateQueries({ queryKey: ["candidates"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const filtered = (candidates ?? []).filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.full_name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q)
    );
  });

  function set<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Candidates</h2>
          <p className="text-sm text-muted-foreground">
            Add and manage student profiles. Login credentials are auto-generated.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search name, email, phone"
              className="pl-9 w-full sm:w-72"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4" /> Add candidate
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>New candidate</DialogTitle>
                <DialogDescription>
                  Password will be auto-generated as{" "}
                  <code className="text-foreground">firstname@birthyear</code>.
                </DialogDescription>
              </DialogHeader>
              <form
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  createMut.mutate();
                }}
              >
                <Field label="Full name *">
                  <Input
                    required
                    value={form.full_name}
                    onChange={(e) => set("full_name", e.target.value)}
                  />
                </Field>
                <Field label="Email *">
                  <Input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                </Field>
                <Field label="Date of birth *">
                  <Input
                    type="date"
                    required
                    value={form.date_of_birth}
                    onChange={(e) => set("date_of_birth", e.target.value)}
                  />
                </Field>
                <Field label="Phone">
                  <Input
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                  />
                </Field>
                <Field label="Gender">
                  <Select
                    value={form.gender}
                    onValueChange={(v) => set("gender", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Vehicle type">
                  <Select
                    value={form.vehicle_type}
                    onValueChange={(v) => set("vehicle_type", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sedan">Sedan</SelectItem>
                      <SelectItem value="Hatchback">Hatchback</SelectItem>
                      <SelectItem value="SUV">SUV</SelectItem>
                      <SelectItem value="Automatic">Automatic</SelectItem>
                      <SelectItem value="Two-wheeler">Two-wheeler</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="License type">
                  <Select
                    value={form.license_type}
                    onValueChange={(v) => set("license_type", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LMV">LMV</SelectItem>
                      <SelectItem value="MCWG">MCWG</SelectItem>
                      <SelectItem value="HMV">HMV</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Batch timing">
                  <Input
                    placeholder="e.g. 7-9 AM"
                    value={form.batch_timing}
                    onChange={(e) => set("batch_timing", e.target.value)}
                  />
                </Field>
                <Field label="Joining date">
                  <Input
                    type="date"
                    value={form.joining_date}
                    onChange={(e) => set("joining_date", e.target.value)}
                  />
                </Field>
                <Field label="Payment amount">
                  <Input
                    type="number"
                    min="0"
                    value={form.payment_amount}
                    onChange={(e) => set("payment_amount", e.target.value)}
                  />
                </Field>
                <Field label="Instructor">
                  <Input
                    value={form.instructor_name}
                    onChange={(e) => set("instructor_name", e.target.value)}
                  />
                </Field>
                <Field label="Address" className="sm:col-span-2">
                  <Input
                    value={form.address}
                    onChange={(e) => set("address", e.target.value)}
                  />
                </Field>
                <Field label="Notes" className="sm:col-span-2">
                  <Input
                    value={form.notes}
                    onChange={(e) => set("notes", e.target.value)}
                  />
                </Field>
                <DialogFooter className="sm:col-span-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMut.isPending}>
                    {createMut.isPending && (
                      <Loader2 className="size-4 animate-spin" />
                    )}
                    Create candidate
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {createdCreds && (
        <div className="rounded-2xl border bg-success/10 p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="text-sm">
            <p className="font-medium text-foreground">Candidate created</p>
            <p className="text-muted-foreground">
              Share these credentials securely:{" "}
              <code className="text-foreground">{createdCreds.email}</code> /{" "}
              <code className="text-foreground">{createdCreds.password}</code>
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(
                  `Email: ${createdCreds.email}\nPassword: ${createdCreds.password}`,
                );
                toast.success("Copied");
              }}
            >
              <Copy className="size-3.5" /> Copy
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setCreatedCreds(null)}
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-surface border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-medium">Candidate</th>
                <th className="text-left px-5 py-3 font-medium">Phone</th>
                <th className="text-left px-5 py-3 font-medium">Vehicle</th>
                <th className="text-left px-5 py-3 font-medium">Payment</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
                <th className="text-left px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-5 py-3" colSpan={7}>
                      <Skeleton className="h-6 w-full" />
                    </td>
                  </tr>
                ))}
              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td
                    className="px-5 py-10 text-center text-muted-foreground"
                    colSpan={7}
                  >
                    No candidates yet. Click "Add candidate" to get started.
                  </td>
                </tr>
              )}
              {!isLoading &&
                filtered.map((c) => (
                  <tr key={c.id} className="border-t hover:bg-accent/30">
                    <td className="px-5 py-3">
                      <div className="font-medium">{c.full_name}</div>
                      <div className="text-xs text-muted-foreground">
                        {c.email}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {c.phone ?? "—"}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {c.vehicle_type ?? "—"}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={
                          "px-2 py-0.5 rounded-full text-xs font-medium " +
                          (c.payment_status === "paid"
                            ? "bg-success/15 text-success"
                            : "bg-warning/15 text-warning-foreground")
                        }
                      >
                        {c.payment_status ?? "pending"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {c.training_status ?? "enrolled"}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {c.joining_date ?? "—"}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          if (confirm(`Delete ${c.full_name}?`))
                            deleteMut.mutate(c.id);
                        }}
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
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

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={"space-y-1.5 " + (className ?? "")}>
      <Label className="text-xs">{label}</Label>
      {children}
    </div>
  );
}
