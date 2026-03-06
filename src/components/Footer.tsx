const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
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
    <footer className="border-t border-card-border pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="text-primary"
              >
                <circle cx="12" cy="12" r="4" fill="currentColor" />
                <circle cx="4" cy="6" r="2" fill="#7dd3fc" />
                <circle cx="20" cy="6" r="2" fill="#7dd3fc" />
                <circle cx="4" cy="18" r="2" fill="#7dd3fc" />
                <circle cx="20" cy="18" r="2" fill="#7dd3fc" />
                <line x1="12" y1="12" x2="4" y2="6" stroke="#334155" strokeWidth="1" />
                <line x1="12" y1="12" x2="20" y2="6" stroke="#334155" strokeWidth="1" />
                <line x1="12" y1="12" x2="4" y2="18" stroke="#334155" strokeWidth="1" />
                <line x1="12" y1="12" x2="20" y2="18" stroke="#334155" strokeWidth="1" />
              </svg>
              <span className="font-semibold">6th Degree</span>
            </div>
            <p className="text-sm text-foreground/50">
              Your network, visualized.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-semibold mb-3">{col.heading}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-foreground/50 hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social icons placeholder + copyright */}
        <div className="mt-12 pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/40">
            &copy; 2026 6th Degree. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["X", "LI", "GH"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-8 h-8 rounded-full bg-card border border-card-border flex items-center justify-center text-xs text-foreground/40 hover:text-foreground hover:border-foreground/30 transition-colors"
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
