import { CheckCircle2, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  "Local-first timer — SQLite-backed, never loses data",
  "Multi-monitor screenshot capture",
  "Keyboard & mouse activity detection",
  "Offline queue with automatic sync on reconnect",
  "< 250MB RAM while actively tracking",
];

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function WindowsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 5.5L10.5 4.5V11.5H3V5.5ZM3 12.5H10.5V19.5L3 18.5V12.5ZM11.5 4.35L21 3V11.5H11.5V4.35ZM11.5 12.5H21V21L11.5 19.65V12.5Z" />
    </svg>
  );
}

function DesktopMockup() {
  return (
    <div
      className="glass rounded-2xl overflow-hidden shadow-2xl"
      style={{ animation: "float-window 6s ease-in-out infinite" }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
        <span className="size-3 rounded-full bg-red-500/80" />
        <span className="size-3 rounded-full bg-yellow-500/80" />
        <span className="size-3 rounded-full bg-green-500/80" />
        <div className="flex-1 text-center text-xs text-white/40 font-medium">
          Tempo
        </div>
      </div>

      {/* App content */}
      <div className="p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-lg bg-gradient-to-br from-[oklch(0.555_0.163_48.998)] to-amber-400 flex items-center justify-center">
              <Play className="size-3.5 text-white fill-white" />
            </div>
            <span className="text-white font-semibold text-sm">Tempo</span>
          </div>
          <span className="text-[10px] text-white/40 px-2 py-1 rounded-full bg-white/5 border border-white/10">
            Tracking
          </span>
        </div>

        <div className="text-center py-2">
          <div
            className="text-5xl font-bold text-gradient tabular-nums tracking-tight"
            style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
          >
            04:32:18
          </div>
          <div className="text-white/40 text-xs mt-2 uppercase tracking-widest">
            Today
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-white/40 text-[10px] uppercase tracking-wider">
            Project
          </span>
          <div className="glass rounded-lg px-3 py-2 text-sm text-white/90 flex items-center justify-between">
            <span>Website Redesign</span>
            <span className="size-2 rounded-full bg-[oklch(0.555_0.163_48.998)] animate-pulse" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-white/40 text-[10px] uppercase tracking-wider">
              Activity
            </span>
            <span className="text-[oklch(0.75_0.14_50)] text-xs font-medium">
              76%
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[oklch(0.555_0.163_48.998)] to-amber-400"
              style={{ width: "76%" }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-white/40 text-[10px] uppercase tracking-wider">
            Recent Screenshots
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="aspect-video rounded-md bg-gradient-to-br from-white/10 to-white/5 border border-white/5 backdrop-blur-sm"
              />
            ))}
          </div>
        </div>

        <button className="w-full py-3 rounded-xl bg-[oklch(0.555_0.163_48.998)] text-white text-sm font-semibold hover:opacity-90 transition shadow-lg shadow-[oklch(0.555_0.163_48.998/0.3)]">
          Stop Timer
        </button>
      </div>
    </div>
  );
}

export function DesktopAgent() {
  return (
    <section className="section-padding bg-[#080808]">
      <div className="container-marketing">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <div className="flex flex-col gap-6">
            <span className="inline-block self-start px-3 py-1 rounded-full bg-[oklch(0.555_0.163_48.998/0.12)] border border-[oklch(0.555_0.163_48.998/0.3)] text-[oklch(0.75_0.14_50)] text-xs font-medium uppercase tracking-wider">
              Desktop Agent
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-gradient-white">Works silently. </span>
              <span className="text-gradient">Tracks everything.</span>
            </h2>

            <p className="text-white/60 text-lg max-w-xl leading-relaxed">
              A lightweight background agent for macOS and Windows. Local-first
              architecture means your data is never lost, even offline.
            </p>

            <ul className="flex flex-col gap-3 mt-2">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2
                    className="size-5 shrink-0 mt-0.5 text-green-400"
                    strokeWidth={2}
                  />
                  <span className="text-white/80 leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 mt-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#download-mac"
                  className={cn(
                    "inline-flex items-center gap-2.5 px-6 py-3 rounded-xl",
                    "bg-[oklch(0.555_0.163_48.998)] text-white font-medium text-sm",
                    "hover:opacity-90 transition shadow-lg shadow-[oklch(0.555_0.163_48.998/0.25)]"
                  )}
                >
                  <AppleIcon className="size-5" />
                  Download for macOS
                </a>
                <a
                  href="#download-windows"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl glass text-white font-medium text-sm hover:bg-white/10 transition"
                >
                  <WindowsIcon className="size-5" />
                  Download for Windows
                </a>
              </div>
              <p className="text-white/40 text-xs">
                Version 1.0.40 · Auto-updates enabled
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="relative">
            <div
              className="absolute -inset-10 bg-gradient-to-br from-[oklch(0.555_0.163_48.998/0.15)] to-transparent rounded-full blur-3xl -z-10"
              aria-hidden="true"
            />
            <DesktopMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DesktopAgent;
