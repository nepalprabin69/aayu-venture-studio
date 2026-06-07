import { Reveal } from "./Reveal";

const steps = [
  { no: "01", title: "Discovery", desc: "Understanding business challenges." },
  { no: "02", title: "Architecture", desc: "Designing scalable technical foundations." },
  { no: "03", title: "Development", desc: "Engineering enterprise-grade systems." },
  { no: "04", title: "Deployment", desc: "Secure deployment and optimization." },
  { no: "05", title: "Scale", desc: "Continuous growth and operational support." },
];

export function Process() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="container-x py-24 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Process</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              How We Build
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.no} delay={(i % 5) * 0.05}>
              <div className="flex h-full flex-col bg-background p-8">
                <span className="text-sm font-medium tabular-nums text-muted-foreground">
                  {s.no}
                </span>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
