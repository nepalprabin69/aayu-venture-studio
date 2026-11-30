import logoWhite from "@/assets/aayutech-logo-white.png.asset.json";

const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Live Demo", href: "#demo" },
  { label: "Products", href: "#products" },
  { label: "Global Delivery", href: "#global-delivery" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const ventures = [
  { label: "Hospital Management Software", href: "#products" },
  { label: "Dynamic QR Sound Box", href: "#products" },
  { label: "Envelope", href: "#products" },
  { label: "Game Development", href: "#products" },
];

const legal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-mirage text-white">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <img
              src={logoWhite.url}
              alt="AayuTech — Aayu Technologies"
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Engineering Systems That Scale Globally.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-white/50">Company</p>
            <ul className="mt-4 space-y-3">
              {nav.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-white/50">Ventures</p>
            <ul className="mt-4 space-y-3">
              {ventures.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-white/50">Legal</p>
            <ul className="mt-4 space-y-3">
              {legal.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/50">© 2026 Aayu Technologies</p>
          <p className="text-sm text-white/50">aayutech.dev</p>
        </div>
      </div>
    </footer>
  );
}
