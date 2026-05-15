import { CheckCircle2, X, MinusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Cell = "yes" | "no" | "partial" | string;

interface Row {
  feature: string;
  tempo: Cell;
  hubstaff: Cell;
  timeDoctor: Cell;
}

const ROWS: Row[] = [
  { feature: "Time Tracking", tempo: "yes", hubstaff: "yes", timeDoctor: "yes" },
  { feature: "Activity Monitoring", tempo: "yes", hubstaff: "yes", timeDoctor: "yes" },
  { feature: "Screenshot Capture", tempo: "yes", hubstaff: "yes", timeDoctor: "yes" },
  { feature: "Multi-monitor Screenshots", tempo: "yes", hubstaff: "no", timeDoctor: "no" },
  { feature: "Offline Time Tracking", tempo: "yes", hubstaff: "partial", timeDoctor: "no" },
  { feature: "Built-in Leave Management", tempo: "yes", hubstaff: "no", timeDoctor: "no" },
  { feature: "Built-in Payroll", tempo: "yes", hubstaff: "no", timeDoctor: "no" },
  { feature: "Attendance Automation", tempo: "yes", hubstaff: "no", timeDoctor: "partial" },
  { feature: "Shift Management", tempo: "yes", hubstaff: "no", timeDoctor: "no" },
  { feature: "Employee Documents", tempo: "yes", hubstaff: "no", timeDoctor: "no" },
  { feature: "Multi-org Support", tempo: "yes", hubstaff: "no", timeDoctor: "no" },
  { feature: "Pricing (per seat/mo)", tempo: "$8", hubstaff: "$7", timeDoctor: "$7" },
];

function CellIcon({ value, highlight }: { value: Cell; highlight?: boolean }) {
  if (value === "yes") {
    return (
      <CheckCircle2
        className={cn(
          "size-5 mx-auto",
          highlight ? "text-[oklch(0.75_0.14_50)]" : "text-green-400"
        )}
        strokeWidth={2}
      />
    );
  }
  if (value === "no") {
    return <X className="size-5 mx-auto text-red-400/70" strokeWidth={2.5} />;
  }
  if (value === "partial") {
    return (
      <span className="inline-flex items-center gap-1.5 text-amber-300/90 text-xs font-medium">
        <MinusCircle className="size-4" />
        Partial
      </span>
    );
  }
  return (
    <span
      className={cn(
        "font-semibold",
        highlight ? "text-gradient" : "text-white/80"
      )}
    >
      {value}
    </span>
  );
}

export function Comparison() {
  return (
    <section className="section-padding bg-[#050505]">
      <div className="container-marketing">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[oklch(0.555_0.163_48.998/0.12)] border border-[oklch(0.555_0.163_48.998/0.3)] text-[oklch(0.75_0.14_50)] text-xs font-medium uppercase tracking-wider mb-5">
            Comparison
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-5 text-gradient-white">
            Tempo vs the alternatives
          </h2>
          <p className="text-white/60 text-lg max-w-2xl">
            See how we stack up against popular workforce tools.
          </p>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block glass rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-5 text-white/60 font-medium text-sm uppercase tracking-wider">
                  Feature
                </th>
                <th className="px-6 py-5 text-center bg-[oklch(0.555_0.163_48.998/0.08)] relative">
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="text-white font-bold text-base">
                      Tempo
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[oklch(0.555_0.163_48.998/0.2)] text-[oklch(0.75_0.14_50)] border border-[oklch(0.555_0.163_48.998/0.3)] uppercase tracking-wider">
                      Most Features
                    </span>
                  </div>
                </th>
                <th className="px-6 py-5 text-center text-white/70 font-semibold">
                  Hubstaff
                </th>
                <th className="px-6 py-5 text-center text-white/70 font-semibold">
                  Time Doctor
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.feature}
                  className={cn(
                    "border-b border-white/5 last:border-b-0",
                    i % 2 === 1 && "bg-white/[0.015]"
                  )}
                >
                  <td className="px-6 py-4 text-white/80 text-sm font-medium">
                    {row.feature}
                  </td>
                  <td className="px-6 py-4 text-center bg-[oklch(0.555_0.163_48.998/0.06)]">
                    <CellIcon value={row.tempo} highlight />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <CellIcon value={row.hubstaff} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <CellIcon value={row.timeDoctor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden flex flex-col gap-4">
          {ROWS.map((row) => (
            <div key={row.feature} className="glass rounded-xl p-5">
              <div className="text-white font-semibold mb-4 text-sm">
                {row.feature}
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-[oklch(0.555_0.163_48.998/0.08)] border border-[oklch(0.555_0.163_48.998/0.2)]">
                  <span className="text-[10px] text-[oklch(0.75_0.14_50)] uppercase tracking-wider font-medium">
                    Tempo
                  </span>
                  <CellIcon value={row.tempo} highlight />
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] text-white/50 uppercase tracking-wider font-medium">
                    Hubstaff
                  </span>
                  <CellIcon value={row.hubstaff} />
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] text-white/50 uppercase tracking-wider font-medium">
                    Time Doctor
                  </span>
                  <CellIcon value={row.timeDoctor} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-white/70 text-base md:text-lg mt-10 max-w-2xl mx-auto">
          Tempo is the only platform with a{" "}
          <span className="text-gradient font-semibold">
            complete HR suite built in
          </span>
          .
        </p>
      </div>
    </section>
  );
}

export default Comparison;
