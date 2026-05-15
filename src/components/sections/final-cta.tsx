import { cn } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32 bg-[#080808]">
      {/* Background glow orbs */}
      <div
        aria-hidden
        className="absolute -top-32 -left-32 size-[500px] rounded-full bg-[oklch(0.555_0.163_48.998)] opacity-[0.18] blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-32 size-[600px] rounded-full bg-[oklch(0.65_0.18_55)] opacity-[0.15] blur-[160px] pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,#080808_75%)] pointer-events-none"
      />

      <div className="container-marketing relative">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
            <span className="text-white">Stop juggling tools.</span>
            <br />
            <span className="text-gradient">
              Start managing your workforce.
            </span>
          </h2>

          <p className="text-white/60 text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            Join thousands of teams who replaced their time tracker, HR
            spreadsheets, and attendance system with Tempo.
          </p>

          <div className="mt-10 flex gap-4 justify-center flex-wrap">
            <button
              type="button"
              className={cn(
                "px-7 py-3.5 rounded-xl font-semibold text-base",
                "bg-[oklch(0.555_0.163_48.998)] text-white",
                "shadow-[0_0_40px_oklch(0.555_0.163_48.998/0.5)]",
                "hover:shadow-[0_0_60px_oklch(0.555_0.163_48.998/0.7)] hover:brightness-110",
                "transition-all"
              )}
            >
              Start Free Trial — No Credit Card
            </button>
            <button
              type="button"
              className={cn(
                "px-7 py-3.5 rounded-xl font-semibold text-base",
                "glass text-white hover:bg-white/10 hover:border-white/20 transition-all"
              )}
            >
              See a Live Demo
            </button>
          </div>

          <div className="mt-8 flex gap-8 justify-center flex-wrap text-sm text-white/40">
            <span>✓ 14-day free trial</span>
            <span>✓ Setup in 10 minutes</span>
            <span>✓ Cancel anytime</span>
          </div>

          <div className="mt-12">
            <span className="glass rounded-full px-5 py-2.5 inline-flex items-center gap-2 text-xs text-white/60 font-medium tracking-wide">
              <span aria-hidden>🔒</span>
              SOC 2 · GDPR · AES-256 Encrypted
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
