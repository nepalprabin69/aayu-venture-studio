import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";

const products = [
  {
    no: "01",
    name: "Unified Healthcare Platform",
    category: "Healthcare Technology",
    status: "Live",
    desc: "A complete digital healthcare ecosystem connecting hospitals, pharmacies, and clinical operations.",
  },
  {
    no: "02",
    name: "Infra as a Service",
    category: "Cloud Infrastructure",
    status: "Live",
    desc: "Enterprise cloud infrastructure and hosting services designed for reliability, security, and scalability.",
    external: "https://aayutech.cloud",
    externalLabel: "Visit Aayu Cloud",
  },
  {
    no: "03",
    name: "Dynamic QR Sound Box",
    category: "Fintech Infrastructure",
    status: "Active",
    desc: "Smart payment notification hardware and software ecosystem for modern merchants.",
  },
  {
    no: "04",
    name: "LinkedIn Automation Platform",
    category: "Business Automation",
    status: "Active",
    desc: "AI-powered lead generation and outreach automation platform.",
  },
];

export function Products() {
  return (
    <section id="products" className="border-t border-border bg-surface">
      <div className="container-x py-24 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Products</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Technology Ventures
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Products built and operated by Aayu Technologies.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.no} delay={(i % 2) * 0.05}>
              <article className="group flex h-full flex-col rounded-xl border border-border bg-background p-8 transition-shadow hover:shadow-md">
                <div className="flex items-start justify-between">
                  <span className="text-sm font-medium tabular-nums text-muted-foreground">
                    {p.no}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                    {p.status}
                  </span>
                </div>
                <p className="mt-8 text-xs uppercase tracking-wider text-muted-foreground">
                  {p.category}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  {p.external && (
                    <a
                      href={p.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary px-3.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {p.externalLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
