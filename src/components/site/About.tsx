import { Reveal } from "./Reveal";

export const aboutStats = [
  { value: "4+", label: "Projects" },
  { value: "10+", label: "Team Members" },
  { value: "4", label: "Products" },
  { value: "Multiple", label: "Industries" },
];

export function About() {
  return (
    <section id="about" className="border-t border-border bg-surface">
      <div className="container-x py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">About the Company</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                A Venture Studio for Enterprise Technology
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
                <p>Aayu Technologies is more than a software company.</p>
                <p>
                  We identify industry challenges, build technology solutions, and operate scalable
                  ventures across healthcare, fintech, developer infrastructure, and games.
                </p>
                <p>
                  By combining engineering expertise with long-term operational thinking, we create
                  technology platforms designed to endure and grow.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
                {aboutStats.map((s) => (
                  <div key={s.label} className="bg-background p-8">
                    <dt className="text-3xl font-semibold tracking-tight">{s.value}</dt>
                    <dd className="mt-2 text-sm text-muted-foreground">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
