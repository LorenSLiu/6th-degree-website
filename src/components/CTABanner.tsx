"use client";

import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section id="cta" className="py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10"
      >
        <div className="relative rounded-3xl overflow-hidden border border-card-border bg-surface">
          <div className="absolute inset-0 bg-radial-warm" />
          <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-accent/20 blur-[100px]" />
          <div className="absolute -bottom-32 -left-20 w-[360px] h-[360px] rounded-full bg-rose/10 blur-[110px]" />

          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-10 px-7 py-14 sm:px-12 sm:py-20 items-end">
            <div>
              <span className="eyebrow">Stay in touch, on purpose.</span>
              <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tightest leading-[1.04]">
                Your next opportunity is{" "}
                <span className="font-serif italic font-normal text-accent-light">
                  one warm intro
                </span>{" "}
                away.
              </h2>
              <p className="mt-5 text-foreground/65 max-w-xl leading-relaxed">
                Join the waitlist and be among the first to use 6th Degree.
                We&apos;re letting people in slowly, in small batches, so we get
                this right.
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3"
            >
              <label className="eyebrow" htmlFor="cta-email">
                Your email
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="cta-email"
                  type="email"
                  required
                  placeholder="you@yourdomain.com"
                  className="flex-1 min-w-0 rounded-full bg-background/60 border border-card-border px-5 py-3.5 text-foreground placeholder:text-foreground/35 outline-none focus:border-accent/60 focus:bg-background/80 transition-colors"
                />
                <button
                  type="submit"
                  className="rounded-full bg-foreground text-background font-medium px-6 py-3.5 hover:bg-accent transition-colors whitespace-nowrap"
                >
                  Request access
                </button>
              </div>
              <p className="text-xs text-foreground/40">
                No spam. Unsubscribe in one click.
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
