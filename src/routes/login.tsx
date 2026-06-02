import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ShieldCheck, GraduationCap, Loader2 } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Velocita Academy" },
      { name: "description", content: "Sign in to your Velocita student or admin portal." },
    ],
  }),
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  component: LoginPage,
});

type Tab = "candidate" | "admin";

function LoginPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("candidate");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Welcome back");
    navigate({ to: "/dashboard" });
  }

  return (
    <MarketingLayout>
      <section className="py-20 px-6 min-h-[80vh] grid place-items-center bg-gradient-to-br from-primary/5 via-background to-primary-glow/5">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-2">Sign in to your portal to continue your training.</p>
          </div>

          <div className="rounded-2xl bg-surface border shadow-elegant p-2">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-muted">
              <button
                onClick={() => setTab("candidate")}
                className={"py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-all " + (tab === "candidate" ? "bg-surface shadow-sm text-primary" : "text-muted-foreground")}
              >
                <GraduationCap className="size-4" /> Candidate
              </button>
              <button
                onClick={() => setTab("admin")}
                className={"py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-all " + (tab === "admin" ? "bg-surface shadow-sm text-primary" : "text-muted-foreground")}
              >
                <ShieldCheck className="size-4" /> Admin
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full px-3 py-2.5 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder={tab === "admin" ? "admin@velocita.academy" : "you@example.com"}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full px-3 py-2.5 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder={tab === "candidate" ? "Name@BirthYear" : "Your admin password"}
                />
                {tab === "candidate" && (
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    Your initial password follows the format <code className="font-mono">Name@BirthYear</code> (e.g. <code className="font-mono">Rahul@2003</code>).
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium shadow-elegant hover:opacity-95 disabled:opacity-60"
              >
                {loading && <Loader2 className="size-4 animate-spin" />} Sign in
              </button>
              {tab === "candidate" ? (
                <p className="text-[11px] text-center text-muted-foreground pt-2">
                  Candidate accounts are created by your driving school admin. <Link to="/contact" className="text-primary font-medium">Contact us to enroll →</Link>
                </p>
              ) : (
                <p className="text-[11px] text-center text-muted-foreground pt-2">
                  Admin access only. Contact your account manager if you can't sign in.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
