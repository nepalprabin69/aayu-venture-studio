import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const DEMO_URL = "https://fourleaf.aayutech.dev";
const LOAD_TIMEOUT_MS = 8000;

export function LiveDemo() {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");

  useEffect(() => {
    if (status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("failed"), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  return (
    <section id="demo" className="border-t border-border">
      <div className="container-x py-24 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Live Demo</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              See Our Hospital Management Software in Action
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Explore a working demo of our HMS. Walk through patient registration, admissions,
              records, pharmacy, laboratory and billing in a live environment.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 w-full min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-border" />
              <span className="ml-3 truncate text-xs text-muted-foreground">fourleaf.aayutech.dev</span>
            </div>
            <div className="relative aspect-[3/4] w-full sm:aspect-[4/3] lg:aspect-[16/10]">
              {status !== "failed" && (
                <iframe
                  src={DEMO_URL}
                  title="Aayu HMS Live Demo"
                  loading="lazy"
                  onLoad={() => setStatus("loaded")}
                  className="absolute inset-0 h-full w-full border-0"
                />
              )}
              {status === "failed" && (
                <div className="absolute inset-0 grid place-items-center bg-surface p-6">
                  <div className="max-w-sm rounded-xl border border-border bg-background p-8 text-center">
                    <p className="text-lg font-semibold tracking-tight">
                      Open the live demo in a new tab
                    </p>
                    <Button asChild className="mt-6 rounded-md">
                      <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                        Open Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-md">
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                Open Full Demo
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-md">
              <a href="#contact">
                Request Demo Access
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Demo environment with sample data only. No real patient information is shown.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
