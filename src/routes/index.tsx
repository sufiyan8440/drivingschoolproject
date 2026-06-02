import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Car, Bike, ShieldCheck, Sparkles, Clock, Award, ArrowRight,
  GraduationCap, MapPin, Mail, Phone, Star, CheckCircle2,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";
import heroImage from "@/assets/hero-driving.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velocita Academy — Premium Driving School & Student Portal" },
      { name: "description", content: "Master the road with technical precision and expert instruction. Modern fleet, certified instructors, and a complete student portal to track every lesson." },
      { property: "og:title", content: "Velocita Academy — Premium Driving School" },
      { property: "og:description", content: "Professional driving education with a modern student portal. Trial classes, beginner to advanced programs, and certified instructors." },
    ],
  }),
  component: HomePage,
});

const programs = [
  { name: "Beginner Driving", duration: "20 hrs", vehicle: "Hatchback", price: "$499" },
  { name: "Intermediate", duration: "15 hrs", vehicle: "Sedan", price: "$649" },
  { name: "Advanced Road", duration: "25 hrs", vehicle: "SUV", price: "$899" },
  { name: "Highway Training", duration: "10 hrs", vehicle: "Sedan", price: "$399" },
  { name: "Parking Mastery", duration: "8 hrs", vehicle: "Compact", price: "$299" },
  { name: "Two-Wheeler", duration: "12 hrs", vehicle: "Scooter / Bike", price: "$349" },
  { name: "Automatic Cars", duration: "15 hrs", vehicle: "Automatic", price: "$549" },
  { name: "Heavy Vehicle", duration: "30 hrs", vehicle: "Commercial", price: "$1,299" },
];

const vehicles = [
  { name: "Hatchback", type: "Manual / Petrol", best: "Beginners" },
  { name: "Sedan", type: "Manual / Diesel", best: "Intermediate" },
  { name: "SUV", type: "Automatic / Petrol", best: "Advanced" },
  { name: "Automatic", type: "Automatic / Petrol", best: "All levels" },
  { name: "Scooter", type: "Automatic / Petrol", best: "Two-wheeler" },
  { name: "Bike", type: "Manual / Petrol", best: "Two-wheeler" },
];

const instructors = [
  { name: "Marcus Chen", exp: "12+ years", spec: "Defensive Driving", lang: "EN, ES", rating: 4.9 },
  { name: "Sarah Jenkins", exp: "9 years", spec: "EV & Automatic", lang: "EN, FR", rating: 5.0 },
  { name: "Robert Vance", exp: "25 years", spec: "Highway & Heavy", lang: "EN", rating: 4.8 },
];

const pricing = [
  {
    name: "Basic",
    price: "$499",
    classes: "10 classes",
    features: ["10 hrs behind-the-wheel", "Online theory course", "Basic practice tests", "Pickup & drop"],
    popular: false,
  },
  {
    name: "Standard",
    price: "$849",
    classes: "20 classes",
    features: ["20 hrs behind-the-wheel", "Dual-car practice", "Highway module", "Student portal access", "1 mock test"],
    popular: true,
  },
  {
    name: "Premium",
    price: "$1,299",
    classes: "35 classes",
    features: ["35 hrs intensive", "All-weather training", "License exam concierge", "Lifetime refreshers", "3 mock tests"],
    popular: false,
  },
  {
    name: "Fast Track",
    price: "$1,599",
    classes: "Express",
    features: ["7-day license track", "Dedicated instructor", "Priority test booking", "Premium fleet"],
    popular: false,
  },
];

const faqs = [
  { q: "Do I need any prior driving experience?", a: "No — our Beginner program is designed for first-time drivers with zero experience." },
  { q: "How long does it take to get a license?", a: "Most students complete in 4–8 weeks. Our Fast Track program gets you there in 7 days." },
  { q: "What if I fail the driving test?", a: "Your student portal lets you request a re-test in one click. We'll help you prepare and rebook." },
  { q: "Are vehicles dual-controlled?", a: "Yes, every training vehicle is equipped with dual controls for instructor safety intervention." },
];

const testimonials = [
  { name: "Priya R.", text: "Passed on the first attempt. The student portal made everything organized and stress-free.", rating: 5 },
  { name: "James K.", text: "Marcus was patient and methodical. I learned more in 10 hours than my friends did in 30.", rating: 5 },
  { name: "Aisha M.", text: "The Fast Track program was intense but I got my license in a week. Worth every penny.", rating: 5 },
];

function HomePage() {
  return (
    <MarketingLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-primary-glow/10" />
          <div className="absolute -top-32 -right-32 size-[600px] rounded-full bg-primary/10 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
              <Sparkles className="size-3.5" /> Premium driving education platform
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tighter text-balance mb-6">
              Master the road with <span className="text-gradient-brand">technical precision</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-8">
              Velocita combines a modern fleet, certified instructors, and a real-time student portal so every student masters control before hitting the highway.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium shadow-elegant hover:opacity-95 transition-opacity">
                Book Trial Class <ArrowRight className="size-4" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface border font-medium hover:bg-accent transition-colors">
                Enroll Now
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-foreground/80 hover:text-primary transition-colors">
                Student Login
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm">
              <Stat value="98%" label="First-time pass rate" />
              <Stat value="12k+" label="Students trained" />
              <Stat value="4.9★" label="Average rating" />
            </div>
          </div>
          <div className="lg:col-span-5 animate-fade-up [animation-delay:120ms]">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant ring-soft">
              <img src={heroImage} alt="Modern sedan on a city road at golden hour" width={1600} height={1280} className="w-full h-auto object-cover aspect-[4/5]" />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-4 flex items-center gap-3">
                <div className="size-10 rounded-lg gradient-brand grid place-items-center">
                  <ShieldCheck className="size-5 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Next available trial</p>
                  <p className="text-sm font-semibold">Tomorrow, 10:00 AM</p>
                </div>
                <Link to="/contact" className="text-xs font-medium text-primary">Book →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY US */}
      <section className="py-20 bg-surface-muted/40 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">About the academy</h2>
              <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
                A modern driving school built for real outcomes
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We blend behavioral road safety, defensive driving fundamentals, and a digital-first student experience to produce confident, license-ready drivers — faster.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Feature icon={Award} title="Certified Instructors" desc="Every instructor is government-licensed with 5+ years on the road." />
              <Feature icon={Car} title="Modern Fleet" desc="Dual-control hatchbacks, sedans, SUVs, and EVs." />
              <Feature icon={Clock} title="Flexible Schedule" desc="Morning, evening, and weekend batches with pickup." />
              <Feature icon={ShieldCheck} title="Safety First" desc="Insurance covered. Dual brakes. GPS-tracked sessions." />
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-24 max-w-7xl mx-auto px-6">
        <SectionHead overline="Core curriculum" title="Training Programs" desc="From first-time drivers to commercial certifications — pick the path that fits you." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {programs.map((p) => (
            <div key={p.name} className="group p-6 rounded-2xl bg-surface border hover:border-primary/40 hover:shadow-elegant transition-all">
              <div className="size-10 rounded-lg bg-primary/10 grid place-items-center mb-4">
                <GraduationCap className="size-5 text-primary" />
              </div>
              <h4 className="font-semibold mb-1">{p.name}</h4>
              <p className="text-xs text-muted-foreground mb-4">{p.vehicle} · {p.duration}</p>
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="font-semibold text-primary">{p.price}</span>
                <Link to="/contact" className="text-xs font-medium text-foreground/70 hover:text-primary inline-flex items-center gap-1">
                  Enroll <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VEHICLES */}
      <section className="py-24 bg-surface-muted/40 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead overline="The fleet" title="Vehicle Categories" desc="Practice on the exact vehicle type that matches your goals." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {vehicles.map((v) => (
              <div key={v.name} className="p-5 rounded-xl bg-surface border hover:border-primary/30 transition-colors">
                <div className="size-10 rounded-lg bg-primary/10 grid place-items-center mb-3">
                  {v.name === "Scooter" || v.name === "Bike" ? <Bike className="size-5 text-primary" /> : <Car className="size-5 text-primary" />}
                </div>
                <p className="text-sm font-semibold">{v.name}</p>
                <p className="text-[11px] text-muted-foreground mt-1">{v.type}</p>
                <p className="text-[11px] text-primary mt-2 font-medium">{v.best}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <SectionHead overline="The team" title="Our Instructors" desc="Mentors with decades of combined teaching experience." />
        <div className="grid md:grid-cols-3 gap-6">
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
              <div className="flex items-center justify-between pt-4 border-t text-xs">
                <span className="text-muted-foreground">Languages: {i.lang}</span>
                <span className="inline-flex items-center gap-1 font-medium text-primary"><Star className="size-3 fill-current" /> {i.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 bg-surface-muted/40 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHead overline="Transparent pricing" title="Choose your package" desc="No hidden fees. Cancel or upgrade any time before your first lesson." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricing.map((p) => (
              <div
                key={p.name}
                className={
                  "relative p-6 rounded-2xl bg-surface border flex flex-col " +
                  (p.popular ? "ring-2 ring-primary shadow-elegant" : "")
                }
              >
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
                <Link
                  to="/contact"
                  className={
                    "mt-6 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all " +
                    (p.popular
                      ? "bg-primary text-primary-foreground shadow-elegant hover:opacity-95"
                      : "bg-surface border hover:bg-accent")
                  }
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <SectionHead overline="Loved by students" title="Success stories" desc="Real outcomes from our most recent cohort." />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl bg-surface border">
              <div className="flex gap-0.5 text-primary mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (<Star key={i} className="size-4 fill-current" />))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">"{t.text}"</p>
              <p className="mt-4 text-xs font-medium text-muted-foreground">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-surface-muted/40 border-y">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHead overline="FAQ" title="Frequently asked" desc="Everything you might want to know before enrolling." center />
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5 rounded-xl bg-surface border open:shadow-elegant transition-all">
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium">
                  {f.q}
                  <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHead overline="Get in touch" title="Visit or call us" desc="We answer within 24 hours. Drop by for a free assessment." />
            <div className="space-y-4 text-sm">
              <ContactRow icon={MapPin} label="Address" value="294 Innovation Drive, Suite 12, City Central" />
              <ContactRow icon={Phone} label="Phone" value="+1 (555) 010-0244" />
              <ContactRow icon={Mail} label="Email" value="hello@velocita.academy" />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border shadow-elegant">
            <iframe
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.13%2C51.50%2C-0.10%2C51.52&layer=mapnik"
              className="w-full h-[400px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: typeof Award; title: string; desc: string }) {
  return (
    <div className="p-5 rounded-xl bg-surface border">
      <div className="size-9 rounded-lg bg-primary/10 grid place-items-center mb-3">
        <Icon className="size-4 text-primary" />
      </div>
      <p className="font-medium text-sm">{title}</p>
      <p className="text-xs text-muted-foreground mt-1">{desc}</p>
    </div>
  );
}

function SectionHead({ overline, title, desc, center }: { overline: string; title: string; desc: string; center?: boolean }) {
  return (
    <div className={"mb-12 " + (center ? "text-center" : "")}>
      <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">{overline}</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">{title}</h2>
      <p className={"text-muted-foreground " + (center ? "max-w-xl mx-auto" : "max-w-2xl")}>{desc}</p>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border">
      <div className="size-9 rounded-lg bg-primary/10 grid place-items-center shrink-0">
        <Icon className="size-4 text-primary" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
