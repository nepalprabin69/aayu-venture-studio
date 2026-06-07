import { ShieldCheck, TrendingUp, Settings2, Rocket } from "lucide-react";
import { Reveal } from "./Reveal";

const cards = [
  {
    icon: ShieldCheck,
    title: "Security First",
    desc: "Enterprise-grade security architecture embedded into every system.",
  },
  {
    icon: TrendingUp,
    title: "Scalable by Design",
    desc: "Systems engineered to grow without performance limitations.",
  },
  {
    icon: Settings2,
    title: "Operational Excellence",
    desc: "Strong engineering processes and structured delivery.",
  },
  {
    icon: Rocket,
    title: "Future Ready",
    desc: "Modern architecture prepared for evolving business requirements.",
  },
];

export function WhyAayu() {
  return (
    <section className="border-t border-border">
      <div className="container-x py-24 lg:py-32">
        <Reveal>
          <span className="eyebrow">Why Aayu</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Built for Reliability
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.05}>
              <div className="flex h-full flex-col rounded-xl border border-border bg-background p-10">
                <c.icon className="h-7 w-7 text-foreground" strokeWidth={1.5} />
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
