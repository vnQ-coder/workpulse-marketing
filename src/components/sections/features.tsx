"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Activity,
  Camera,
  Calendar,
  DollarSign,
  BarChart2,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Clock,
    title: "Time Tracking",
    description:
      "Local-first timer that never loses a second, even when offline. SQLite-backed with cloud sync.",
  },
  {
    icon: Activity,
    title: "Activity Monitoring",
    description:
      "Keyboard and mouse activity scoring from 0–100%. Measure engagement, not keystrokes.",
  },
  {
    icon: Camera,
    title: "Screenshot Capture",
    description:
      "Multi-monitor screenshots every 5–10 minutes. Visual proof of work, privacy controls built in.",
  },
  {
    icon: Calendar,
    title: "Leave Management",
    description:
      "Apply, approve, and track leave without a single email. Automated balance calculations.",
  },
  {
    icon: DollarSign,
    title: "Payroll Automation",
    description:
      "From time entries to payslips, calculated automatically. Multiple pay structures supported.",
  },
  {
    icon: BarChart2,
    title: "Analytics & Reports",
    description:
      "Eight reports including timesheets, productivity, and project cost. Zero manual reconciliation.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Features() {
  return (
    <section
      id="features"
      className="section-padding bg-[#050505] relative overflow-hidden"
    >
      <div className="container-marketing">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <motion.span
            variants={cardVariants}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-[oklch(0.555_0.163_48.998)] bg-[oklch(0.555_0.163_48.998/0.1)] border border-[oklch(0.555_0.163_48.998/0.2)]"
          >
            Core Features
          </motion.span>
          <motion.h2
            variants={cardVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl tracking-tight"
          >
            Everything your team{" "}
            <span className="text-gradient">needs</span>
          </motion.h2>
          <motion.p
            variants={cardVariants}
            className="text-lg text-white/60 max-w-2xl"
          >
            Six powerful capabilities, one unified platform.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "glass rounded-2xl p-6 group cursor-default",
                  "transition-colors duration-300",
                  "hover:border-[oklch(0.555_0.163_48.998/0.3)]"
                )}
              >
                <div className="size-10 rounded-lg bg-[oklch(0.555_0.163_48.998/0.15)] flex items-center justify-center transition-colors group-hover:bg-[oklch(0.555_0.163_48.998/0.25)]">
                  <Icon
                    className="size-5 text-[oklch(0.555_0.163_48.998)]"
                    strokeWidth={2}
                  />
                </div>
                <h3 className="text-lg font-semibold text-white mt-4">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/60 mt-2 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Features;
