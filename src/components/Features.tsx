"use client";

import { motion } from "framer-motion";

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tightest leading-[1.05]">
            A second brain for{" "}
            <span className="font-serif italic font-normal text-accent-light">
              the people
            </span>{" "}
            in your life.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="mt-14 grid grid-cols-1 md:grid-cols-6 gap-5 auto-rows-[minmax(220px,auto)]"
        >
          <motion.div
            variants={item}
            className="md:col-span-4 md:row-span-2 relative overflow-hidden rounded-2xl border border-card-border bg-surface card-hover p-7 sm:p-9"
          >
            <div className="relative z-10 max-w-md">
              <FeatureBadge>Map</FeatureBadge>
              <h3 className="mt-4 text-2xl sm:text-[26px] font-semibold tracking-tight">
                See your whole world, at a glance.
              </h3>
              <p className="mt-3 text-foreground/60 leading-relaxed">
                Every connection visualized as an interactive graph. Cluster by
                circle — work, family, deep cuts — and see the web you&apos;ve built.
              </p>
            </div>
            <MiniGraph />
          </motion.div>

          <motion.div
            variants={item}
            className="md:col-span-2 relative rounded-2xl border border-card-border bg-surface card-hover p-7"
          >
            <FeatureBadge>Signal</FeatureBadge>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">
              Freshness, color-coded.
            </h3>
            <p className="mt-2 text-foreground/55 text-sm leading-relaxed">
              Green for warm. Amber for fading. Red for go-call-them-now.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Pill dot="bg-fresh" label="Recent" />
              <Pill dot="bg-warm" label="Cooling" />
              <Pill dot="bg-cold" label="Cold" />
            </div>
          </motion.div>

          <motion.div
            variants={item}
            className="md:col-span-2 relative rounded-2xl border border-card-border bg-surface card-hover p-7"
          >
            <FeatureBadge>Tasks</FeatureBadge>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">
              Per-contact reminders.
            </h3>
            <ul className="mt-4 space-y-2.5">
              <TaskItem checked label="Send Mei the article" />
              <TaskItem label="Book coffee w/ Dev" />
              <TaskItem label="Birthday — Priya, Jul 14" />
            </ul>
          </motion.div>

          <motion.div
            variants={item}
            className="md:col-span-3 relative rounded-2xl border border-card-border bg-surface card-hover p-7"
          >
            <FeatureBadge>History</FeatureBadge>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">
              Every conversation, in context.
            </h3>
            <p className="mt-2 text-foreground/55 text-sm leading-relaxed">
              Calls, texts, meetings, emails — all logged so you walk in warm,
              not blank.
            </p>
            <Timeline />
          </motion.div>

          <motion.div
            variants={item}
            className="md:col-span-3 relative rounded-2xl border border-card-border bg-surface card-hover p-7"
          >
            <FeatureBadge>Privacy</FeatureBadge>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">
              Your network is yours.
            </h3>
            <p className="mt-2 text-foreground/55 text-sm leading-relaxed">
              No social graphs sold. No ad targeting. Export everything,
              anytime.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-foreground/55">
              <Badge>End-to-end encrypted</Badge>
              <Badge>Export to CSV</Badge>
              <Badge>Local-first</Badge>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureBadge({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow text-accent-light/85">{children}</span>;
}

function Pill({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-card-border bg-background/40 text-xs text-foreground/70">
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2.5 py-1 rounded-md border border-card-border bg-background/30 text-foreground/65">
      {children}
    </span>
  );
}

function TaskItem({ checked, label }: { checked?: boolean; label: string }) {
  return (
    <li className="flex items-center gap-2.5">
      <span
        className={`w-4 h-4 rounded-md border flex items-center justify-center ${
          checked ? "bg-accent border-accent" : "border-card-border"
        }`}
      >
        {checked && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M2 5l2 2 4-4"
              stroke="#0b0a0e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span
        className={`text-sm ${
          checked ? "text-foreground/40 line-through" : "text-foreground/85"
        }`}
      >
        {label}
      </span>
    </li>
  );
}

function Timeline() {
  const events = [
    { type: "Call", who: "Alex", when: "3d ago", dot: "bg-fresh" },
    { type: "Email", who: "Priya", when: "1w ago", dot: "bg-warm" },
    { type: "Meeting", who: "Dev", when: "3w ago", dot: "bg-warm" },
  ];
  return (
    <ul className="mt-5 space-y-2">
      {events.map((e, i) => (
        <li
          key={i}
          className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-background/40 border border-card-border"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${e.dot}`} />
            <span className="text-sm text-foreground/85">{e.type}</span>
            <span className="text-sm text-foreground/50 truncate">
              — {e.who}
            </span>
          </span>
          <span className="text-xs text-foreground/40 font-mono shrink-0">
            {e.when}
          </span>
        </li>
      ))}
    </ul>
  );
}

function MiniGraph() {
  const edges: [number, number, number, number][] = [
    [240, 160, 110, 70],
    [240, 160, 360, 80],
    [240, 160, 90, 200],
    [240, 160, 380, 220],
    [240, 160, 220, 50],
    [240, 160, 260, 280],
    [110, 70, 90, 200],
    [360, 80, 380, 220],
    [220, 50, 110, 70],
  ];
  const nodes: [number, number, string][] = [
    [110, 70, "#86d391"],
    [360, 80, "#86d391"],
    [90, 200, "#f0a85c"],
    [380, 220, "#e57373"],
    [220, 50, "#86d391"],
    [260, 280, "#f0a85c"],
  ];
  return (
    <svg
      className="absolute -right-8 -bottom-10 w-[420px] h-[280px] opacity-95 pointer-events-none"
      viewBox="0 0 460 300"
      fill="none"
      aria-hidden
    >
      <defs>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e8a155" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e8a155" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="160" r="130" fill="url(#halo)" />
      {edges.map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#e8a155"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      ))}
      <circle cx="240" cy="160" r="14" fill="#e8a155" />
      {nodes.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#1c1a23" stroke={c} strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
