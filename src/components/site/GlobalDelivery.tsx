import { ArrowUpRight, Users, BriefcaseBusiness, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const deliveryOptions = [
  { icon: Users, title: "Dedicated Engineering Teams" },
  { icon: BriefcaseBusiness, title: "Project-Based Delivery" },
  { icon: MessagesSquare, title: "Transparent Communication" },
];

export function GlobalDelivery() {
  return (
    <section id="global-delivery" className="border-t border-border bg-background">
      <div className="container-x py-24 lg:py-32">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Outsourcing</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Engineering Teams for International Clients
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Alongside our own products, Aayu Technologies delivers outsourced software projects
              for clients in Australia. We provide dedicated engineers and end-to-end project
              delivery with clear communication, overlapping working hours, and structured processes.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {deliveryOptions.map((option, i) => (
            <Reveal key={option.title} delay={i * 0.05}>
              <article className="h-full rounded-xl border border-border bg-background p-7">
                <option.icon className="h-6 w-6 text-foreground" strokeWidth={1.5} />
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{option.title}</h3>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <Button asChild size="lg" className="mt-8 rounded-md">
            <a href="#contact">Discuss Your Project<ArrowUpRight className="h-4 w-4" /></a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}