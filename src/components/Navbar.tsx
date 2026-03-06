"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-card-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <svg
            width="24"
            height="24"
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
          <span className="text-lg font-semibold tracking-tight">
            6th Degree
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            How It Works
          </a>
          <a
            href="#cta"
            className="inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-light text-white text-sm font-medium px-5 py-2 transition-colors"
          >
            Get Started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-foreground/70"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-lg border-b border-card-border px-4 pb-4 space-y-3"
        >
          <a
            href="#features"
            onClick={() => setMobileOpen(false)}
            className="block text-sm text-foreground/70 hover:text-foreground py-2"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileOpen(false)}
            className="block text-sm text-foreground/70 hover:text-foreground py-2"
          >
            How It Works
          </a>
          <a
            href="#cta"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center rounded-full bg-primary text-white text-sm font-medium px-5 py-2"
          >
            Get Started
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
