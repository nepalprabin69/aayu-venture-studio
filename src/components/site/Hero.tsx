import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const metrics = [
  { value: "4+", label: "Projects Built & Operating" },
  { value: "10+", label: "Team Members" },
  { value: "3", label: "Active Products" },
  { value: "Global", label: "Scalable Architecture" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%)",
        }}
      />
      <div className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, color-mix(in oklab, var(--primary) 40%, transparent), transparent)",
        }}
      />
      <div className="container-x relative flex min-h-screen flex-col justify-center pt-28 pb-16">

        <Reveal>
          <span className="eyebrow">Enterprise Technology Ventures</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Engineering Systems
            <br />
            That Scale Globally
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            We build enterprise-grade healthcare platforms, cloud infrastructure, automation
            systems, and digital products that help organizations operate securely, efficiently,
            and at scale.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-md">
              <a href="#contact">
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-md">
              <a href="#contact">Schedule a Demo</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="bg-background p-6 lg:p-8">
                <dt className="text-3xl font-semibold tracking-tight lg:text-4xl">{m.value}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{m.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
