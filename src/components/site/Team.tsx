import { Reveal } from "./Reveal";

const team = [
  {
    name: "Saksham Acharya",
    role: "CEO & Shareholder",
    desc: "Leads strategy, fundraising, hospital partnerships, and growth initiatives.",
  },
  {
    name: "Prabin Nepal",
    role: "COO & Shareholder",
    desc: "Leads operations, client acquisition, automation systems, and business execution.",
  },
  {
    name: "Samrat Ghale",
    role: "CTO & Senior Developer",
    desc: "Architect of HMS backend systems, Azure infrastructure, IoT integrations, and platform engineering.",
  },
  {
    name: "Anish Mandal",
    role: "Senior Frontend Engineer",
    desc: "Responsible for HMS frontend architecture, dashboard systems, and user experience engineering.",
  },
  {
    name: "Sulav Shrestha",
    role: "IT SysAdmin & Network Security",
    desc: "Leads infrastructure architecture, cloud systems, network administration, and operational resilience.",
  },
  {
    name: "Rishab Ghimire",
    role: "Cybersecurity Specialist",
    desc: "Responsible for security audits, VAPT, network hardening, and cybersecurity operations.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export function Team() {
  return (
    <section id="team" className="border-t border-border">
      <div className="container-x py-24 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Leadership</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              The Team Behind Aayu
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 0.05}>
              <div className="h-full bg-background p-8">
                <div className="grid h-16 w-16 place-items-center rounded-xl bg-surface text-lg font-semibold tracking-tight text-foreground grayscale">
                  {initials(m.name)}
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{m.name}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
