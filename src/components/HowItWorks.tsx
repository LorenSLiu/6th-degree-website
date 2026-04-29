"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Bring your people in.",
    description:
      "Import contacts from your phone, LinkedIn, or add them by hand. Group by circle: work, family, the close ones.",
  },
  {
    num: "02",
    title: "Log what matters.",
    description:
      "A call, a coffee, a quick text. Drop it in. Set follow-ups so you don't forget what you said you'd do.",
  },
  {
    num: "03",
    title: "Show up — every time.",
    description:
      "Freshness signals tell you who's drifting. Tap a contact to see your shared history before you reach out.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="md:sticky md:top-28 md:self-start"
          >
            <span className="eyebrow">How it works</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tightest leading-[1.05]">
              Three steps to a network that{" "}
              <span className="font-serif italic font-normal text-accent-light">
                stays warm.
              </span>
            </h2>
            <p className="mt-5 text-foreground/55 max-w-md leading-relaxed">
              No complicated setup. No CRM bloat. Just the small acts of
              attention that compound into real relationships.
            </p>
          </motion.div>

          <ol className="relative">
            <span className="absolute left-[14px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/0 via-accent/40 to-accent/0" />
            {steps.map((s, i) => (
              <motion.li
                key={s.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-12 pb-12 last:pb-0"
              >
                <span className="absolute left-0 top-0 w-7 h-7 rounded-full border border-accent/40 bg-background flex items-center justify-center text-[11px] font-mono text-accent">
                  {s.num}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-foreground/60 leading-relaxed max-w-lg">
                  {s.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
