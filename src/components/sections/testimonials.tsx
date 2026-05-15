import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  initials: string;
  avatarColor: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Tempo replaced Hubstaff and our entire HR spreadsheet stack. We saved $800/month and 10 hours of admin work a week.",
    name: "Sarah Chen",
    title: "Head of Operations @ Meridian Digital",
    initials: "SC",
    avatarColor: "bg-gradient-to-br from-orange-500 to-amber-600",
  },
  {
    quote:
      "The offline tracking is a game changer for our field teams in rural areas. No more 'the wifi was down' excuses for missing time.",
    name: "James Okafor",
    title: "CTO @ BuildRight Co.",
    initials: "JO",
    avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600",
  },
  {
    quote:
      "We went from 6 different tools to one. Onboarding took a morning. Our managers actually use it.",
    name: "Priya Sharma",
    title: "HR Director @ Stackwave Labs",
    initials: "PS",
    avatarColor: "bg-gradient-to-br from-purple-500 to-fuchsia-600",
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-[#050505]">
      <div className="container-marketing">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-[oklch(0.75_0.15_55)] font-medium mb-4">
            What teams say
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Trusted by <span className="text-gradient">growing teams</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-8 flex flex-col transition-all duration-300 hover:border-white/20 animate-[fadeInUp_0.6s_ease-out_forwards] opacity-0"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span
                aria-hidden
                className="text-5xl font-black leading-none text-[oklch(0.555_0.163_48.998)]"
              >
                &ldquo;
              </span>

              <p className="text-white/80 text-base leading-relaxed mt-4 flex-1">
                {t.quote}
              </p>

              <div className="h-px bg-white/10 my-6" />

              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "size-11 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0",
                    t.avatarColor
                  )}
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/50 text-xs truncate">{t.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mt-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="size-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

export default Testimonials;
