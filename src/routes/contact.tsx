import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Velocita Academy" },
      { name: "description", content: "Book a trial class or get in touch with Velocita Driving Academy. We respond within 24 hours." },
      { property: "og:title", content: "Contact — Velocita Academy" },
      { property: "og:description", content: "Reach out to book a trial or ask about programs." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    (e.target as HTMLFormElement).reset();
    toast.success("Thanks! We'll be in touch within 24 hours.");
  };

  return (
    <MarketingLayout>
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">Get in touch</p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">Visit or call us</h1>
            <p className="text-muted-foreground mb-8">We answer within 24 hours. Drop by for a free assessment.</p>
            <div className="space-y-4 text-sm mb-8">
              <Row icon={MapPin} label="Address" value="294 Innovation Drive, Suite 12, City Central" />
              <Row icon={Phone} label="Phone" value="+1 (555) 010-0244" />
              <Row icon={Mail} label="Email" value="hello@velocita.academy" />
            </div>
            <div className="rounded-2xl overflow-hidden border shadow-elegant">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.13%2C51.50%2C-0.10%2C51.52&layer=mapnik"
                className="w-full h-[280px]"
                loading="lazy"
              />
            </div>
          </div>
          <form onSubmit={onSubmit} className="p-6 md:p-8 rounded-2xl bg-surface border shadow-elegant space-y-4">
            <h2 className="text-xl font-semibold">Book a trial class</h2>
            <Field label="Full name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" type="tel" />
            <div>
              <label className="text-xs font-medium text-muted-foreground">Program of interest</label>
              <select name="program" className="mt-1 w-full h-10 rounded-md border bg-background px-3 text-sm">
                <option>Beginner Driving</option>
                <option>Intermediate</option>
                <option>Advanced Road</option>
                <option>Highway Training</option>
                <option>Two-Wheeler</option>
                <option>Heavy Vehicle</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Message</label>
              <textarea name="message" rows={4} className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm" placeholder="Tell us about your goals or preferred schedule." />
            </div>
            <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium shadow-elegant hover:opacity-95 transition-opacity disabled:opacity-60">
              {submitting ? "Sending…" : (<>Send message <Send className="size-4" /></>)}
            </button>
          </form>
        </div>
      </section>
    </MarketingLayout>
  );
}

function Row({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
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

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}{required && " *"}</label>
      <input name={name} type={type} required={required} className="mt-1 w-full h-10 rounded-md border bg-background px-3 text-sm" />
    </div>
  );
}
