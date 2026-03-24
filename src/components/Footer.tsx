export default function Footer() {
  const nav = [
    {
      group: "Product",
      links: [
        { label: "Architecture", href: "#features" },
        { label: "How It Works", href: "#solution" },
        { label: "Pricing", href: "#" },
      ],
    },
    {
      group: "Resources",
      links: [
        { label: "Documentation", href: "#" },
        { label: "Whitepaper", href: "#" },
        { label: "Changelog", href: "#" },
      ],
    },
    {
      group: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Contact", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-4 rounded-sm bg-primary block shadow-[0_0_10px_hsl(190_90%_50%/0.5)]" />
              <span className="font-display text-base font-semibold tracking-[-0.04em]">
                Aetheris
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Distributed edge intelligence for real-time AI inference. Deploy
              sharded LLMs with zero latency.
            </p>
            <div className="flex gap-3 mt-4">
              {["GitHub", "X", "LinkedIn"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Nav groups */}
          {nav.map((g) => (
            <div key={g.group}>
              <h4 className="text-xs font-mono-data text-muted-foreground uppercase tracking-widest mb-3">
                {g.group}
              </h4>
              <ul className="space-y-2">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground font-mono-data">
            © {new Date().getFullYear()} Aetheris, Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-mono-data">
            Edge-native · Privacy-first · Open standards
          </p>
        </div>
      </div>
    </footer>
  );
}
