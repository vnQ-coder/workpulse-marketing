import { Building2, Download, BarChart2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    icon: Building2,
    title: "Create Your Workspace",
    description:
      "Sign up, invite your team, and configure your organization. Takes 2 minutes.",
  },
  {
    number: "02",
    icon: Download,
    title: "Install the Desktop Agent",
    description:
      "Download the lightweight agent for macOS or Windows. It runs silently in the background.",
  },
  {
    number: "03",
    icon: BarChart2,
    title: "Track, Monitor, Manage",
    description:
      "Time is tracked automatically. Screenshots capture activity. HR tools handle the rest.",
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden">
      <div className="container-marketing">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-[oklch(0.555_0.163_48.998)] bg-[oklch(0.555_0.163_48.998/0.1)] border border-[oklch(0.555_0.163_48.998/0.2)]">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl tracking-tight">
            Up and running in{" "}
            <span className="text-gradient">3 steps</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl">
            No IT department needed. Your team is tracking in under 10 minutes.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden md:block absolute top-1/2 left-[16.66%] right-[16.66%] border-t border-dashed border-white/20 -translate-y-1/2 z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className={cn(
                    "glass rounded-2xl p-8 relative overflow-hidden",
                    "transition-colors duration-300",
                    "hover:border-[oklch(0.555_0.163_48.998/0.3)]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 right-4 text-7xl md:text-8xl font-black text-gradient opacity-20 leading-none select-none"
                  >
                    {step.number}
                  </span>

                  <div className="relative flex flex-col gap-4">
                    <div className="size-12 rounded-xl bg-[oklch(0.555_0.163_48.998/0.15)] flex items-center justify-center">
                      <Icon
                        className="size-6 text-[oklch(0.555_0.163_48.998)]"
                        strokeWidth={2}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="text-white/60 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
