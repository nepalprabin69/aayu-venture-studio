import { Code2, Cloud, Layers, Cpu, ShieldCheck, PenTool } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Enterprise-grade software engineered for performance, reliability, and growth.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    desc: "Scalable infrastructure and cloud environments designed for modern businesses.",
  },
  {
    icon: Layers,
    title: "SaaS Development",
    desc: "End-to-end SaaS architecture, deployment, and lifecycle management.",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    desc: "Intelligent workflows, AI integrations, and process automation solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Security-first engineering with modern protection frameworks.",
  },
  {
    icon: PenTool,
    title: "UI/UX Engineering",
    desc: "Interfaces that balance usability, performance, and elegance.",
  },
];

export function Services() {
  return (
    <section id="services" className="border-t border-border">
      <div className="container-x py-24 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Services</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Enterprise Engineering Services
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              From software development to cloud infrastructure, we design systems built for
              long-term scale.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.05}>
              <div className="group h-full bg-background p-8 transition-colors hover:bg-surface">
                <s.icon className="h-6 w-6 text-foreground" strokeWidth={1.5} />
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
