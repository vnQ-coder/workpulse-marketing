"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const brokenTools = [
  { emoji: "📊", name: "Leave in Google Sheets", tag: "No sync" },
  { emoji: "⏱", name: "Time in Clockify", tag: "Manual export" },
  { emoji: "💰", name: "Payroll in Excel", tag: "No sync" },
  { emoji: "📅", name: "Attendance in Notion", tag: "Manual export" },
  { emoji: "📸", name: "Screenshots in... email?", tag: "No sync" },
  { emoji: "📋", name: "Reports in 3 places", tag: "Manual export" },
];

const tempoFeatures = [
  "Time Tracking",
  "Activity Monitoring",
  "Screenshots",
  "Leave Management",
  "Payroll",
  "Attendance",
  "Shifts",
  "Reports",
  "HR Records",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Problem() {
  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden">
      <div className="container-marketing">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-[oklch(0.555_0.163_48.998)] bg-[oklch(0.555_0.163_48.998/0.1)] border border-[oklch(0.555_0.163_48.998/0.2)]"
          >
            The Problem
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl tracking-tight"
          >
            Your team runs on{" "}
            <span className="text-gradient">six different tools.</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-white/60 max-w-2xl"
          >
            Spreadsheets for leave. Another app for time. A third for payroll.
            Nothing talks to each other.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16"
        >
          {brokenTools.map((tool) => (
            <motion.div
              key={tool.name}
              variants={itemVariants}
              className={cn(
                "glass rounded-xl p-4 border-red-500/20 flex flex-col gap-3 relative"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{tool.emoji}</span>
                <span className="size-6 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 text-xs font-bold">
                  ✕
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-white/90">
                  {tool.name}
                </span>
                <span className="text-xs font-mono text-red-400/80">
                  {tool.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-3 mb-12"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-5xl md:text-6xl font-black text-gradient">
              VS
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/20" />
          </div>
          <p className="text-white/60 text-base md:text-lg font-medium">
            Tempo replaces all of it
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className={cn(
            "glass rounded-2xl p-8 md:p-10 relative",
            "border-[oklch(0.555_0.163_48.998/0.3)]"
          )}
          style={{
            boxShadow:
              "0 0 80px -20px oklch(0.555 0.163 48.998 / 0.3), inset 0 1px 0 0 oklch(0.555 0.163 48.998 / 0.1)",
          }}
        >
          <div className="flex flex-col items-center text-center gap-2 mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              One platform.{" "}
              <span className="text-gradient">Everything connected.</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {tempoFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 border border-white/10"
              >
                <span className="size-5 rounded-full bg-[oklch(0.555_0.163_48.998)] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  ✓
                </span>
                <span className="text-sm font-medium text-white/90">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Problem;
