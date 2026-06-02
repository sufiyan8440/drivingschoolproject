import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Velocita Academy" },
      { name: "description", content: "Transparent driving school packages — no hidden fees. Basic, Standard, Premium, and Fast Track tracks." },
      { property: "og:title", content: "Pricing — Velocita Academy" },
      { property: "og:description", content: "Choose the package that fits your timeline and budget." },
    ],
  }),
  component: PricingPage,
});

const pricing = [
  { name: "Basic", price: "$499", classes: "10 classes", popular: false,
    features: ["10 hrs behind-the-wheel", "Online theory course", "Basic practice tests", "Pickup & drop"] },
  { name: "Standard", price: "$849", classes: "20 classes", popular: true,
    features: ["20 hrs behind-the-wheel", "Dual-car practice", "Highway module", "Student portal access", "1 mock test"] },
  { name: "Premium", price: "$1,299", classes: "35 classes", popular: false,
    features: ["35 hrs intensive", "All-weather training", "License exam concierge", "Lifetime refreshers", "3 mock tests"] },
  { name: "Fast Track", price: "$1,599", classes: "Express", popular: false,
    features: ["7-day license track", "Dedicated instructor", "Priority test booking", "Premium fleet"] },
];

function PricingPage() {
  return (
    <MarketingLayout>
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Transparent pricing</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">Choose your package</h1>
          <p className="text-muted-foreground">No hidden fees. Cancel or upgrade any time before your first lesson.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pricing.map((p) => (
            <div key={p.name} className={"relative p-6 rounded-2xl bg-surface border flex flex-col " + (p.popular ? "ring-2 ring-primary shadow-elegant" : "")}>
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-wider">
                  Most popular
                </div>
              )}
              <p className="text-sm font-medium text-muted-foreground">{p.name}</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight">{p.price}</p>
              <p className="text-xs text-muted-foreground">{p.classes}</p>
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="text-sm flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className={"mt-6 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all " + (p.popular ? "bg-primary text-primary-foreground shadow-elegant hover:opacity-95" : "bg-surface border hover:bg-accent")}>
                Get started
              </Link>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
