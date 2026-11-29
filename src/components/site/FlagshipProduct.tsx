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

function DashboardMock() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 text-xs text-muted-foreground">hms.aayutech.dev</span>
      </div>
      <div className="p-5">
        <p className="mb-3 text-xs text-muted-foreground">Illustrative interface</p>
        <div className="grid grid-cols-3 gap-3">
          {["Admissions", "Occupancy", "Revenue"].map((k, i) => (
            <div key={k} className="rounded-lg border border-border p-3">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</p>
              <p className="mt-1 text-lg font-semibold tracking-tight">
                {["1,284", "92%", "₨ 4.2M"][i]}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-border p-4">
          <div className="flex items-end gap-2">
            {[40, 65, 52, 78, 60, 88, 72, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-foreground/80"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {[
            ["Patient intake", "Completed"],
            ["Lab results sync", "Processing"],
            ["Pharmacy dispatch", "Queued"],
          ].map(([a, b]) => (
            <div
              key={a}
              className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs"
            >
              <span className="text-foreground">{a}</span>
              <span className="text-muted-foreground">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FlagshipProduct() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="container-x py-24 lg:py-32">
        <Reveal>
          <span className="eyebrow">Flagship Product · Hospital Management Software</span>
        </Reveal>
        <div className="mt-8 grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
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
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <DashboardMock />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
