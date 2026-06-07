import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-primary text-primary-foreground">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div className="container-x relative py-28 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ready to Build What Comes Next?
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-primary-foreground/70">
              Whether you're modernizing healthcare infrastructure, launching a SaaS platform,
              automating operations, or scaling enterprise systems, Aayu Technologies can help turn
              ambitious ideas into resilient technology.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="rounded-md">
                <a href="#contact">Book a Consultation</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-md border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <a href="#contact">Schedule a Demo</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-md border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <a href="#contact">Contact Sales</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
