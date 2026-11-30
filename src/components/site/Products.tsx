import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const products = [
  {
    no: "01",
    name: "Hospital Management Software (HMS)",
    category: "Healthcare Technology",
    status: "Live",
    desc: "A complete system for hospital operations, from admissions and clinical records to pharmacy, lab and billing.",
  },
  {
    no: "02",
    name: "Dynamic QR Sound Box",
    category: "Fintech Infrastructure",
    status: "Active",
    desc: "Smart payment notification hardware and software ecosystem for modern merchants.",
  },
  {
    no: "03",
    name: "Envelope",
    category: "Developer Infrastructure",
    status: "Active",
    desc: "A self-hostable delivery and routing kernel that sends and routes messages and notifications reliably across channels.",
  },
  {
    no: "04",
    name: "Game Development",
    category: "Games",
    status: "In Development",
    desc: "Our in-house game studio work: designing and building interactive games.",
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
                  <Button asChild variant="link" className="h-auto gap-1.5 p-0 text-foreground">
                    <a href={p.no === "01" ? "#demo" : "#contact"}>
                    {p.no === "01" ? "Try Live Demo" : "Learn More"}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
