"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

const activityBars: number[] = [40, 65, 50, 78, 55, 88, 72, 95, 60, 82, 68, 90];

const statTiles: { label: string; value: string }[] = [
  { label: "Activity", value: "87%" },
  { label: "Screenshots", value: "24" },
  { label: "Team", value: "8 online" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080808]">
      {/* Glow orbs */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-[oklch(0.555_0.163_48.998/0.12)] blur-[120px]"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-[#f59e0b]/8 blur-[100px]"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container-marketing relative z-10 grid items-center gap-16 lg:grid-cols-2">
        {/* Left column */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center rounded-full border border-[oklch(0.555_0.163_48.998/0.4)] bg-[oklch(0.555_0.163_48.998/0.08)] px-4 py-1.5 text-xs font-medium text-[oklch(0.75_0.14_50)]"
          >
            Workforce Management Platform
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-6 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
          >
            <span className="block">Track Time.</span>
            <span className="block">Manage Teams.</span>
            <span className="block text-gradient">Ship Faster.</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-6 max-w-md text-lg text-white/60"
          >
            Tempo combines time tracking, activity monitoring, leave management,
            payroll, and attendance into one platform your whole team actually uses.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              type="button"
              className={cn(
                "inline-flex items-center justify-center rounded-lg bg-[oklch(0.555_0.163_48.998)] px-6 py-3 text-base font-semibold text-white transition-all duration-300",
                "hover:shadow-[0_0_30px_oklch(0.555_0.163_48.998/0.4)] hover:bg-[oklch(0.6_0.17_48.998)]"
              )}
            >
              Start Free Trial
              <span className="ml-2">→</span>
            </button>
            <button
              type="button"
              className="glass inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Play className="size-4" />
              Watch Demo
            </button>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-4 text-sm text-white/40"
          >
            No credit card required · 14-day free trial · Cancel anytime
          </motion.p>
        </motion.div>

        {/* Right column — mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="glass rounded-2xl p-6 shadow-[0_25px_80px_rgba(0,0,0,0.5)]"
        >
          {/* Mockup header */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white/80">
              Tempo Dashboard
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>

          {/* Timer */}
          <div className="mt-6 rounded-xl bg-white/5 p-5 border border-white/5">
            <div className="tabular text-5xl font-bold text-[oklch(0.75_0.14_50)]">
              08:24:37
            </div>
            <div className="mt-2 text-xs uppercase tracking-wider text-white/40">
              Time Tracked Today
            </div>
          </div>

          {/* Activity bar chart */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-white/60">
                Activity Today
              </span>
              <span className="tabular text-xs text-white/40">12h</span>
            </div>
            <div className="flex h-24 items-end gap-1.5">
              {activityBars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-[oklch(0.555_0.163_48.998)] to-[oklch(0.75_0.14_50)]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Stat tiles */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {statTiles.map((t) => (
              <div
                key={t.label}
                className="rounded-lg bg-white/5 border border-white/5 p-3"
              >
                <div className="text-[10px] uppercase tracking-wider text-white/40">
                  {t.label}
                </div>
                <div className="tabular mt-1 text-sm font-semibold text-white">
                  {t.value}
                </div>
              </div>
            ))}
          </div>

          {/* Recent Screenshots */}
          <div className="mt-5">
            <div className="mb-2 text-xs font-medium text-white/60">
              Recent Screenshots
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="aspect-video rounded-md bg-gradient-to-br from-white/10 to-white/5 border border-white/5 backdrop-blur"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
