import { createFileRoute } from "@tanstack/react-router";
import { Car, Bike } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/vehicles")({
  head: () => ({
    meta: [
      { title: "Vehicle Fleet — Velocita Academy" },
      { name: "description", content: "Practice on the exact vehicle type that matches your goals — hatchbacks, sedans, SUVs, automatics, scooters, and bikes." },
      { property: "og:title", content: "Vehicle Fleet — Velocita Academy" },
      { property: "og:description", content: "Modern, dual-controlled fleet for every license category." },
    ],
  }),
  component: VehiclesPage,
});

const vehicles = [
  { name: "Hatchback", type: "Manual / Petrol", best: "Beginners", note: "Compact dimensions and forgiving clutch — ideal for first-time drivers." },
  { name: "Sedan", type: "Manual / Diesel", best: "Intermediate", note: "Smoother ride for highway pacing and lane-change practice." },
  { name: "SUV", type: "Automatic / Petrol", best: "Advanced", note: "Higher seating position and weight to master spatial awareness." },
  { name: "Automatic", type: "Automatic / Petrol", best: "All levels", note: "Skip the clutch — focus on observation and decision-making." },
  { name: "Scooter", type: "Automatic / Petrol", best: "Two-wheeler", note: "Twist-and-go simplicity for city commute training." },
  { name: "Bike", type: "Manual / Petrol", best: "Two-wheeler", note: "Gear shifting, balance, and cornering on a geared motorcycle." },
];

function VehiclesPage() {
  return (
    <MarketingLayout>
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">The fleet</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">Vehicle Categories</h1>
          <p className="text-muted-foreground">Every car is dual-control equipped and fully insured for training use.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vehicles.map((v) => {
            const Icon = v.name === "Scooter" || v.name === "Bike" ? Bike : Car;
            return (
              <div key={v.name} className="p-6 rounded-2xl bg-surface border hover:border-primary/30 transition-colors">
                <div className="size-10 rounded-lg bg-primary/10 grid place-items-center mb-4">
                  <Icon className="size-5 text-primary" />
                </div>
                <h3 className="font-semibold">{v.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{v.type}</p>
                <p className="text-sm text-foreground/70 mt-3">{v.note}</p>
                <p className="text-xs text-primary mt-4 font-medium">Best for: {v.best}</p>
              </div>
            );
          })}
        </div>
      </section>
    </MarketingLayout>
  );
}
