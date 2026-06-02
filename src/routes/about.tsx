import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Car, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Velocita Academy" },
      { name: "description", content: "A modern driving school built for real outcomes — certified instructors, modern fleet, and a digital-first student experience." },
      { property: "og:title", content: "About Velocita Academy" },
      { property: "og:description", content: "Behavioral road safety meets a digital-first student experience." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MarketingLayout>
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">About the academy</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-6">A modern driving school built for real outcomes</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Velocita blends behavioral road safety, defensive driving fundamentals, and a digital-first student
            experience to produce confident, license-ready drivers — faster. From your first trial class to your
            road test, every step is tracked, scheduled, and supported in your student portal.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Feature icon={Award} title="Certified Instructors" desc="Government-licensed instructors with 5+ years of teaching." />
          <Feature icon={Car} title="Modern Fleet" desc="Dual-control hatchbacks, sedans, SUVs, and EVs." />
          <Feature icon={Clock} title="Flexible Schedule" desc="Morning, evening, and weekend batches with pickup." />
          <Feature icon={ShieldCheck} title="Safety First" desc="Insurance covered. Dual brakes. GPS-tracked sessions." />
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          <Stat value="98%" label="First-time pass rate" />
          <Stat value="12k+" label="Students trained" />
          <Stat value="4.9★" label="Average rating across reviews" />
        </div>

        <div className="mt-20 rounded-2xl bg-surface border p-8 md:p-12 text-center shadow-elegant">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">Ready to start?</h2>
          <p className="text-muted-foreground mb-6">Book a free trial class — meet your instructor, drive a dual-control car, and decide.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium shadow-elegant hover:opacity-95 transition-opacity">
            Book Trial Class <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </MarketingLayout>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: typeof Award; title: string; desc: string }) {
  return (
    <div className="p-5 rounded-2xl bg-surface border">
      <div className="size-10 rounded-lg bg-primary/10 grid place-items-center mb-3">
        <Icon className="size-5 text-primary" />
      </div>
      <p className="font-semibold mb-1">{title}</p>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-6 rounded-2xl bg-surface-muted border text-center">
      <p className="text-4xl font-semibold tracking-tight text-primary">{value}</p>
      <p className="text-xs text-muted-foreground mt-2">{label}</p>
    </div>
  );
}
