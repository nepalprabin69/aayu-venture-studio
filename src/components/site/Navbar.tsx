import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/aayutech-logo.png.asset.json";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Live Demo", href: "#demo" },
  { label: "Products", href: "#products" },
  { label: "Global Delivery", href: "#global-delivery" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const productItems = [
  { label: "Hospital Management Software", href: "#products" },
  { label: "Dynamic QR Sound Box", href: "#products" },
  { label: "Envelope", href: "#products" },
  { label: "Game Development", href: "#products" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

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


        <div className="hidden items-center gap-8 lg:flex">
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
          <a
            href="#demo"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Live Demo
          </a>

          <div className="group relative">
            <Button
              variant="ghost"
              className="h-auto gap-1 p-0 text-sm font-normal text-muted-foreground hover:bg-transparent hover:text-foreground"
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={() => setProductsOpen((value) => !value)}
              onKeyDown={(event) => { if (event.key === "Escape") setProductsOpen(false); }}
            >
              Products
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
            </Button>
            <div id="products-menu" className={cn("absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100", productsOpen ? "visible opacity-100" : "invisible opacity-0")}>
              <div className="rounded-lg border border-border bg-background/95 p-2 shadow-md backdrop-blur-xl">
                {productItems.map((p) => (
                  <a
                    key={p.label}
                    href={p.href}
                    onClick={() => setProductsOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a
            href="#global-delivery"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Global Delivery
          </a>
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

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild size="sm" className="rounded-md">
            <a href="#contact">Book a Consultation</a>
          </Button>
        </div>


        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden -mr-2 grid h-10 w-10 place-items-center"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {/* Mobile slide-over */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "lg:hidden border-t border-border bg-background transition-[max-height] duration-300",
          open ? "max-h-[calc(100dvh-5rem)] overflow-y-auto" : "max-h-0 overflow-hidden border-t-transparent",
        )}
      >
        <div className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => l.label === "Products" ? (
            <div key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-base font-medium text-foreground/90 hover:bg-surface">Products</a>
              {productItems.map((p) => (
                <a key={p.label} href={p.href} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-2 py-2.5 text-sm font-medium text-foreground/90 hover:bg-surface">
                  {p.label}
                </a>
              ))}
            </div>
          ) : (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-base font-medium text-foreground/90 hover:bg-surface"
            >
              {l.label}
            </a>
          ))}
          <Button asChild className="mt-2 rounded-md" onClick={() => setOpen(false)}>
            <a href="#contact">Book a Consultation</a>
          </Button>

        </div>
      </div>
    </header>
  );
}
