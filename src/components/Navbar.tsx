"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-card-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2.5 group">
          <Logo />
          <span className="text-[15px] font-medium tracking-tight">
            6th Degree
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          <NavLink href="#features">Features</NavLink>
          <NavLink href="#how-it-works">How it works</NavLink>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-[14px] text-foreground/65 hover:text-foreground transition-colors"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="group inline-flex items-center justify-center rounded-full bg-foreground text-background text-[14px] font-medium px-4 py-2 hover:bg-accent transition-colors"
          >
            Join the waitlist
            <svg
              className="ml-1.5 transition-transform group-hover:translate-x-0.5"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-foreground/70"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 7h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-card-border px-5 pb-5 space-y-3 pt-2"
        >
          {[
            ["Features", "#features"],
            ["How it works", "#how-it-works"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block text-base text-foreground/75 py-2"
            >
              {label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center w-full rounded-full bg-foreground text-background text-sm font-medium px-5 py-3"
          >
            Join the waitlist
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-[14px] text-foreground/65 hover:text-foreground transition-colors px-3 py-2"
    >
      {children}
    </a>
  );
}

function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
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
