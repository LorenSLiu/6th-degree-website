const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-card-border pt-16 pb-10 mt-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Logo />
              <span className="font-medium tracking-tight">6th Degree</span>
            </div>
            <p className="text-sm text-foreground/55 max-w-xs leading-relaxed">
              The personal CRM for people who care about who they keep close.
            </p>
            <p className="mt-6 text-xs text-foreground/35 font-mono">
              Made for the small, real moments.
            </p>
          </div>

          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h4 className="eyebrow mb-4">{col.heading}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/35">
            © 2026 6th Degree. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {[
              ["X", "https://x.com"],
              ["LI", "https://linkedin.com"],
              ["GH", "https://github.com"],
            ].map(([s, href]) => (
              <a
                key={s}
                href={href}
                className="w-8 h-8 rounded-full border border-card-border bg-surface flex items-center justify-center text-[10px] tracking-wider text-foreground/45 hover:text-foreground hover:border-foreground/30 transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function Logo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <line x1="12" y1="12" x2="4.5" y2="6.5" stroke="#e8a155" strokeOpacity="0.5" strokeWidth="0.9" />
      <line x1="12" y1="12" x2="19.5" y2="6.5" stroke="#e8a155" strokeOpacity="0.5" strokeWidth="0.9" />
      <line x1="12" y1="12" x2="4.5" y2="17.5" stroke="#e8a155" strokeOpacity="0.5" strokeWidth="0.9" />
      <line x1="12" y1="12" x2="19.5" y2="17.5" stroke="#e8a155" strokeOpacity="0.5" strokeWidth="0.9" />
      <circle cx="4.5" cy="6.5" r="1.6" fill="#f0ece4" opacity="0.85" />
      <circle cx="19.5" cy="6.5" r="1.6" fill="#f0ece4" opacity="0.85" />
      <circle cx="4.5" cy="17.5" r="1.6" fill="#f0ece4" opacity="0.85" />
      <circle cx="19.5" cy="17.5" r="1.6" fill="#f0ece4" opacity="0.85" />
      <circle cx="12" cy="12" r="3.4" fill="#e8a155" />
    </svg>
  );
}
