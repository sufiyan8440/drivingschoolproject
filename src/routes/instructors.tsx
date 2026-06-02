import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/instructors")({
  head: () => ({
    meta: [
      { title: "Instructors — Velocita Academy" },
      { name: "description", content: "Meet our certified driving instructors — mentors with decades of combined teaching experience." },
      { property: "og:title", content: "Our Instructors — Velocita Academy" },
      { property: "og:description", content: "Government-licensed instructors with 5+ years of professional teaching." },
    ],
  }),
  component: InstructorsPage,
});

const instructors = [
  { name: "Marcus Chen", exp: "12+ years", spec: "Defensive Driving", lang: "EN, ES", rating: 4.9, bio: "Specialist in defensive driving fundamentals and high-traffic city navigation." },
  { name: "Sarah Jenkins", exp: "9 years", spec: "EV & Automatic", lang: "EN, FR", rating: 5.0, bio: "Leads our EV and automatic-vehicle curriculum with a calm, methodical approach." },
  { name: "Robert Vance", exp: "25 years", spec: "Highway & Heavy", lang: "EN", rating: 4.8, bio: "Veteran instructor for highway training and commercial heavy-vehicle licensing." },
  { name: "Ana Velasquez", exp: "7 years", spec: "Beginner Coaching", lang: "EN, ES", rating: 4.9, bio: "Patient first-time driver coach — turns nervous beginners into confident drivers." },
  { name: "Daniel Park", exp: "11 years", spec: "Parking & Maneuvers", lang: "EN, KO", rating: 4.8, bio: "Tight-spot parking, parallel parking, and precision maneuvering specialist." },
  { name: "Leila Haddad", exp: "8 years", spec: "Two-Wheeler", lang: "EN, AR", rating: 4.9, bio: "Lead instructor for two-wheeler training, balance work, and cornering." },
];

function InstructorsPage() {
  return (
    <MarketingLayout>
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">The team</p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">Our Instructors</h1>
          <p className="text-muted-foreground">Mentors with decades of combined teaching experience.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructors.map((i) => (
            <div key={i.name} className="p-6 rounded-2xl bg-surface border shadow-elegant">
              <div className="flex items-center gap-4 mb-4">
                <div className="size-14 rounded-full gradient-brand grid place-items-center text-primary-foreground font-semibold text-lg">
                  {i.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{i.name}</p>
                  <p className="text-xs text-muted-foreground">{i.exp} · {i.spec}</p>
                </div>
              </div>
              <p className="text-sm text-foreground/70 mb-4">{i.bio}</p>
              <div className="flex items-center justify-between pt-4 border-t text-xs">
                <span className="text-muted-foreground">Languages: {i.lang}</span>
                <span className="inline-flex items-center gap-1 font-medium text-primary"><Star className="size-3 fill-current" /> {i.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
