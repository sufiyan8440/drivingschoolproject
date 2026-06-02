import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, ArrowRight } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Training Programs — Velocita Academy" },
      { name: "description", content: "Explore every Velocita driving program — from beginner to commercial heavy-vehicle training." },
      { property: "og:title", content: "Training Programs — Velocita Academy" },
      { property: "og:description", content: "From first-time drivers to commercial certifications, pick the program that fits your goals." },
    ],
  }),
  component: ProgramsPage,
});

const programs = [
  { name: "Beginner Driving", duration: "20 hrs", vehicle: "Hatchback", price: "$499", desc: "Build core control, mirror discipline, and city confidence from zero." },
  { name: "Intermediate", duration: "15 hrs", vehicle: "Sedan", price: "$649", desc: "Refine lane discipline, parking, and traffic decision-making." },
  { name: "Advanced Road", duration: "25 hrs", vehicle: "SUV", price: "$899", desc: "Highway merging, night driving, and defensive maneuvers." },
  { name: "Highway Training", duration: "10 hrs", vehicle: "Sedan", price: "$399", desc: "High-speed control, lane changes, and long-distance pacing." },
  { name: "Parking Mastery", duration: "8 hrs", vehicle: "Compact", price: "$299", desc: "Parallel, reverse, and tight-spot parking until it's muscle memory." },
  { name: "Two-Wheeler", duration: "12 hrs", vehicle: "Scooter / Bike", price: "$349", desc: "Balance, cornering, and city navigation on two wheels." },
  { name: "Automatic Cars", duration: "15 hrs", vehicle: "Automatic", price: "$549", desc: "Skip the clutch — focus on steering, observation, and flow." },
  { name: "Heavy Vehicle", duration: "30 hrs", vehicle: "Commercial", price: "$1,299", desc: "Commercial license track with truck and bus instruction." },
];

function ProgramsPage() {
  return (
    <MarketingLayout>
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Core curriculum</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">Training Programs</h1>
          <p className="text-muted-foreground">From first-time drivers to commercial certifications — pick the path that fits you.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((p) => (
            <div key={p.name} className="p-6 rounded-2xl bg-surface border hover:border-primary/40 hover:shadow-elegant transition-all">
              <div className="size-10 rounded-lg bg-primary/10 grid place-items-center mb-4">
                <GraduationCap className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">{p.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{p.vehicle} · {p.duration}</p>
              <p className="text-sm text-foreground/70 mb-4">{p.desc}</p>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="font-semibold text-primary">{p.price}</span>
                <Link to="/contact" className="text-xs font-medium hover:text-primary inline-flex items-center gap-1">
                  Enroll <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
