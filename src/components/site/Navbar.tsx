import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/aayutech-logo.png.asset.json";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const productItems = [
  { label: "Unified Healthcare Platform", href: "#products" },
  { label: "Aayu Cloud", href: "https://aayutech.cloud", external: true },
  { label: "Dynamic QR Sound Box", href: "#products" },
  { label: "LinkedIn Automation", href: "#products" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-background/0",
      )}
    >
      <nav
        className={cn(
          "container-x flex items-center justify-between transition-all duration-300",
          scrolled ? "h-14" : "h-20",
        )}
      >
        <a href="#top" className="flex items-center" aria-label="Aayu Technologies">
          <img
            src={logo.url}
            alt="AayuTech — Aayu Technologies"
            className={cn(
              "w-auto transition-all duration-300",
              scrolled ? "h-7" : "h-9",
            )}
          />
        </a>


        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </a>
          <a
            href="#services"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Services
          </a>

          <div className="group relative">
            <button className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
              Products
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="rounded-lg border border-border bg-background/95 p-2 shadow-md backdrop-blur-xl">
                {productItems.map((p) => (
                  <a
                    key={p.label}
                    href={p.href}
                    {...(p.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex items-center justify-between gap-2 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    {p.label}
                    {p.external && <ExternalLink className="h-3.5 w-3.5 shrink-0" />}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a
            href="#team"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Team
          </a>
          <a
            href="#contact"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </a>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild size="sm" variant="outline" className="rounded-md">
            <a href="https://aayutech.cloud" target="_blank" rel="noopener noreferrer">
              Visit aayutech.cloud
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
          <Button asChild size="sm" className="rounded-md">
            <a href="#contact">Book a Consultation</a>
          </Button>
        </div>


        <button
          className="md:hidden -mr-2 grid h-10 w-10 place-items-center"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile slide-over */}
      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-border bg-background transition-[max-height] duration-300",
          open ? "max-h-[32rem]" : "max-h-0 border-t-transparent",
        )}
      >
        <div className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-base font-medium text-foreground/90 hover:bg-surface"
            >
              {l.label}
            </a>
          ))}
          <p className="px-2 pt-3 text-xs uppercase tracking-wider text-muted-foreground">
            Products
          </p>
          {productItems.map((p) => (
            <a
              key={p.label}
              href={p.href}
              {...(p.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-md px-2 py-2.5 text-sm font-medium text-foreground/90 hover:bg-surface"
            >
              {p.label}
              {p.external && <ExternalLink className="h-3.5 w-3.5" />}
            </a>
          ))}
          <Button asChild variant="outline" className="mt-2 rounded-md" onClick={() => setOpen(false)}>
            <a href="https://aayutech.cloud" target="_blank" rel="noopener noreferrer">
              Visit aayutech.cloud
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
          <Button asChild className="mt-2 rounded-md" onClick={() => setOpen(false)}>
            <a href="#contact">Book a Consultation</a>
          </Button>

        </div>
      </div>
    </header>
  );
}
