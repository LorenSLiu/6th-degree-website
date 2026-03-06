"use client";

import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section id="cta" className="py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/80 to-primary px-6 py-16 sm:px-12 sm:py-20 text-center">
          {/* Subtle radial glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Your next opportunity is one connection away.
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Join 6th Degree and start building a network that works for you.
            </p>
            <a
              href="#"
              className="inline-flex items-center justify-center mt-8 rounded-full bg-white text-primary font-semibold px-8 py-3 hover:bg-white/90 transition-colors"
            >
              Get Started Free
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
