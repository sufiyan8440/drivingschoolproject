import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface-muted/50">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-md gradient-brand grid place-items-center">
              <div className="size-3 rounded-full border-2 border-primary-foreground" />
            </div>
            <span className="font-semibold tracking-tight text-lg">Velocita Academy</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            The highest standard in driving education and behavioral road safety. Trusted by thousands of students.
          </p>
        </div>
        <div>
          <h5 className="text-sm font-semibold mb-4">Academy</h5>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/programs" className="hover:text-primary">Programs</Link></li>
            <li><Link to="/vehicles" className="hover:text-primary">Vehicles</Link></li>
            <li><Link to="/instructors" className="hover:text-primary">Instructors</Link></li>
            <li><Link to="/pricing" className="hover:text-primary">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-sm font-semibold mb-4">Account</h5>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/login" className="hover:text-primary">Login</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-6 text-xs text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Velocita Driving Academy. All rights reserved.</p>
          <p>Built for excellence on the road.</p>
        </div>
      </div>
    </footer>
  );
}
