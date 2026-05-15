"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}

const stats: Stat[] = [
  { value: 12000, suffix: "+", label: "Teams Tracked" },
  { value: 98.9, suffix: "%", label: "Uptime SLA", decimals: 1 },
  { value: 50, suffix: "+", label: "Countries" },
  { value: 4.9, suffix: "/5", label: "Average Rating", decimals: 1 },
];

const DURATION = 2000;

function formatValue(v: number, decimals: number): string {
  if (decimals > 0) return v.toFixed(decimals);
  return Math.floor(v).toLocaleString();
}

function CountUp({ target, decimals = 0 }: { target: number; decimals?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / DURATION, 1);
              // easeOutCubic
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(target * eased);
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setValue(target);
              }
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{formatValue(value, decimals)}</span>;
}

export function StatsBar() {
  return (
    <section className="border-y border-white/8 bg-[#050505] py-12">
      <div className="container-marketing">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/10">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col items-center justify-center px-6 py-4 text-center",
                i === 0 && "md:pl-0",
                i === stats.length - 1 && "md:pr-0"
              )}
            >
              <div className="tabular text-4xl font-bold lg:text-5xl text-gradient">
                <CountUp target={stat.value} decimals={stat.decimals ?? 0} />
                {stat.suffix}
              </div>
              <div className="mt-1 text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsBar;
