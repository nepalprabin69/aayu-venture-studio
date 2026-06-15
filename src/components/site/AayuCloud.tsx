import {
  Cpu,
  Server,
  ShieldCheck,
  Database,
  Activity,
  RefreshCw,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "./Reveal";

const capabilities = [
  {
    icon: Cpu,
    name: "Compute Services",
    desc: "Scalable virtual machines and enterprise workloads.",
  },
  {
    icon: Server,
    name: "Managed Infrastructure",
    desc: "Infrastructure management and operational support.",
  },
  {
    icon: ShieldCheck,
    name: "Secure Networking",
    desc: "Private networking, firewall protection, and traffic control.",
  },
  {
    icon: Database,
    name: "Storage Solutions",
    desc: "Reliable object storage and backup systems.",
  },
  {
    icon: Activity,
    name: "Monitoring & Observability",
    desc: "Real-time infrastructure monitoring and insights.",
  },
  {
    icon: RefreshCw,
    name: "Disaster Recovery",
    desc: "Business continuity and infrastructure resilience.",
  },
];

function TopologyDiagram() {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      className="h-full w-full text-foreground/30"
      aria-hidden="true"
    >
      {/* connecting lines */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.5">
        <line x1="200" y1="40" x2="80" y2="120" />
        <line x1="200" y1="40" x2="200" y2="120" />
        <line x1="200" y1="40" x2="320" y2="120" />
        <line x1="80" y1="120" x2="200" y2="120" />
        <line x1="200" y1="120" x2="320" y2="120" />
        <line x1="80" y1="120" x2="40" y2="170" />
        <line x1="80" y1="120" x2="120" y2="170" />
        <line x1="320" y1="120" x2="280" y2="170" />
        <line x1="320" y1="120" x2="360" y2="170" />
      </g>
      {/* nodes */}
      <g fill="currentColor">
        <circle cx="200" cy="40" r="6" />
        <circle cx="80" cy="120" r="4" />
        <circle cx="200" cy="120" r="4" />
        <circle cx="320" cy="120" r="4" />
        <circle cx="40" cy="170" r="3" />
        <circle cx="120" cy="170" r="3" />
        <circle cx="280" cy="170" r="3" />
        <circle cx="360" cy="170" r="3" />
      </g>
    </svg>
  );
}

export function AayuCloud() {
  return (
    <section
      id="aayu-cloud"
      className="relative overflow-hidden border-t border-border bg-background"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-[0.4]" aria-hidden="true" />
      <div className="container-x relative py-24 lg:py-32">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">Venture · Cloud Infrastructure</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Aayu Cloud
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-lg font-medium text-muted-foreground">
                Enterprise Infrastructure Built for Scale
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                Aayu Cloud provides modern infrastructure services for businesses
                that require reliability, security, and operational flexibility.
                Built on enterprise-grade architecture, the platform delivers
                scalable compute, storage, networking, and managed infrastructure
                solutions for growing organizations.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://aayutech.cloud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Visit Aayu Cloud
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
                >
                  Book Infrastructure Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-border bg-surface p-8">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Network Topology
                </p>
                <div className="mt-4 aspect-[2/1]">
                  <TopologyDiagram />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.05}>
              <article className="group flex h-full flex-col rounded-xl border border-border bg-background p-7 transition-colors hover:border-foreground/30">
                <c.icon className="h-6 w-6 text-foreground" strokeWidth={1.5} />
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {c.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
