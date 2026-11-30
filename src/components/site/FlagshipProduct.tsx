import {
  Activity,
  ClipboardList,
  Pill,
  FlaskConical,
  BarChart3,
  Receipt,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const features = [
  { icon: Activity, title: "Patient Management" },
  { icon: ClipboardList, title: "Electronic Medical Records" },
  { icon: Pill, title: "Pharmacy Operations" },
  { icon: FlaskConical, title: "Diagnostics & Laboratory" },
  { icon: Receipt, title: "Billing" },
  { icon: BarChart3, title: "Analytics & Reporting" },
];

export function FlagshipProduct() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="container-x py-24 lg:py-32">
        <Reveal>
          <span className="eyebrow">Flagship Product · Hospital Management Software</span>
        </Reveal>
        <div className="mt-8 max-w-3xl">
          <div>
            <Reveal delay={0.05}>
              <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Hospital Management Software Built for Real Hospitals
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Our Hospital Management Software (HMS) runs day-to-day hospital operations in one
                system: patient registration and admissions, electronic medical records, pharmacy,
                diagnostics and laboratory, billing, and reporting.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {features.map((f) => (
                  <div key={f.title} className="flex items-center gap-3 bg-background p-4">
                    <f.icon className="h-5 w-5 shrink-0 text-foreground" strokeWidth={1.5} />
                    <span className="text-sm font-medium">{f.title}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <Button asChild size="lg" className="mt-8 rounded-md">
                <a href="#contact">
                  Request Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="mt-3 rounded-md sm:ml-3 sm:mt-8">
                <a href="#demo">Try the Live Demo</a>
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
