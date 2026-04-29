"use client";

import { motion } from "framer-motion";
import NetworkGraph from "./NetworkGraph";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial-warm">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-card-border bg-surface/60 backdrop-blur eyebrow"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(232,161,85,0.85)] pulse-soft" />
              Personal CRM, reimagined
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-5xl sm:text-6xl lg:text-[72px] font-semibold tracking-tightest leading-[1.02]"
            >
              Your network,
              <br />
              <span className="font-serif italic font-normal text-accent-light">
                actually
              </span>{" "}
              remembered.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-7 text-lg sm:text-xl text-foreground/65 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              6th Degree maps the people who matter, tracks every interaction,
              and gently nudges you before a connection goes cold.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-9 flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-3"
            >
              <a
                href="#cta"
                className="group inline-flex items-center justify-center rounded-full bg-foreground text-background font-medium px-6 py-3.5 hover:bg-accent transition-colors"
              >
                Join the waitlist
                <svg
                  className="ml-2 transition-transform group-hover:translate-x-0.5"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-card-border bg-surface/40 text-foreground/85 hover:text-foreground hover:border-foreground/30 font-medium px-6 py-3.5 transition-colors"
              >
                See how it works
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex items-center gap-6 sm:gap-10 justify-center lg:justify-start"
            >
              <Stat value="2,400+" label="on the waitlist" />
              <span className="w-px h-9 bg-card-border" />
              <Stat value="∞" label="connections, kept warm" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl border border-card-border bg-surface/40 backdrop-blur-sm p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)]">
              <div className="rounded-[20px] overflow-hidden bg-gradient-to-b from-surface-2/60 to-surface/30">
                <NetworkGraph />
              </div>
            </div>

            <FloatingChip
              className="-left-2 sm:-left-4 lg:-left-6 top-8 sm:top-10"
              dot="bg-fresh"
              label="Last spoke"
              value="3d ago — Alex"
              delay={0.6}
            />
            <FloatingChip
              className="-right-2 sm:-right-4 lg:-right-6 bottom-8 sm:bottom-10"
              dot="bg-cold"
              label="Going cold"
              value="62d — Taylor"
              delay={0.75}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-start">
      <span className="text-foreground font-medium text-base">{value}</span>
      <span className="text-[11px] uppercase tracking-wider text-foreground/45 mt-0.5">
        {label}
      </span>
    </div>
  );
}

function FloatingChip({
  className,
  dot,
  label,
  value,
  delay,
}: {
  className?: string;
  dot: string;
  label: string;
  value: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      className={`hidden sm:flex absolute items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-card-border bg-background/85 backdrop-blur-md shadow-xl ${className ?? ""}`}
    >
      <span className={`w-2 h-2 rounded-full ${dot}`} />
      <div className="flex flex-col leading-tight">
        <span className="text-[10px] uppercase tracking-wider text-foreground/45">
          {label}
        </span>
        <span className="text-xs text-foreground/85 font-medium">{value}</span>
      </div>
    </motion.div>
  );
}
