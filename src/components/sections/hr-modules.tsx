"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Calendar,
  DollarSign,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabId = "leave" | "payroll" | "attendance" | "shifts";

const TABS: { id: TabId; label: string }[] = [
  { id: "leave", label: "Leave" },
  { id: "payroll", label: "Payroll" },
  { id: "attendance", label: "Attendance" },
  { id: "shifts", label: "Shifts" },
];

const FEATURES: Record<TabId, string[]> = {
  leave: [
    "Customizable leave types (PTO, sick, maternity)",
    "Team leave calendar with conflict detection",
    "Auto-calculated balances and accruals",
    "One-click approval workflow",
  ],
  payroll: [
    "Multiple salary structures",
    "Automated payslip generation",
    "Tax and deduction components",
    "Payroll period management",
  ],
  attendance: [
    "Auto-generated from time tracking data",
    "Present / Absent / Half Day / On Leave statuses",
    "Regularization requests",
    "Overtime calculation",
  ],
  shifts: [
    "Shift roster builder",
    "Shift swap requests between employees",
    "Grace period configuration",
    "Break time deduction",
  ],
};

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[oklch(0.555_0.163_48.998/0.15)] text-[oklch(0.75_0.14_50)]">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span className="text-white/80 text-base leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function LeaveMockup() {
  return (
    <div className="glass rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-gradient-to-br from-[oklch(0.555_0.163_48.998)] to-amber-400 flex items-center justify-center text-white font-semibold">
            SK
          </div>
          <div>
            <div className="text-white font-medium text-sm">Sarah Kim</div>
            <div className="text-white/50 text-xs">Engineering</div>
          </div>
        </div>
        <Calendar className="size-5 text-white/40" />
      </div>

      <div className="flex flex-col gap-2 rounded-xl bg-white/[0.03] p-4 border border-white/5">
        <div className="flex items-center justify-between">
          <span className="text-white/60 text-xs uppercase tracking-wider">
            Request
          </span>
          <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-[oklch(0.555_0.163_48.998/0.15)] text-[oklch(0.75_0.14_50)] border border-[oklch(0.555_0.163_48.998/0.3)]">
            Pending Approval
          </span>
        </div>
        <div className="text-white font-semibold">Annual Leave · 5 days</div>
        <div className="text-white/50 text-xs">May 20 – May 24, 2026</div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 py-2.5 rounded-lg bg-[oklch(0.555_0.163_48.998)] text-white text-sm font-medium hover:opacity-90 transition">
          Approve
        </button>
        <button className="flex-1 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm font-medium hover:bg-white/10 transition">
          Reject
        </button>
      </div>
    </div>
  );
}

function PayrollMockup() {
  const earnings = [
    { label: "Base Salary", value: "$5,200.00" },
    { label: "Bonus", value: "$450.00" },
    { label: "Allowances", value: "$320.00" },
  ];
  const deductions = [
    { label: "Tax", value: "-$890.00" },
    { label: "Insurance", value: "-$180.00" },
  ];

  return (
    <div className="glass rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-white/50 text-xs uppercase tracking-wider">
            Payslip
          </div>
          <div className="text-white font-semibold">May 2026</div>
        </div>
        <DollarSign className="size-5 text-white/40" />
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-[oklch(0.75_0.14_50)] text-xs uppercase tracking-wider font-medium">
          Earnings
        </div>
        {earnings.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-white/60">{row.label}</span>
            <span className="text-white/90 font-medium">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-red-300/80 text-xs uppercase tracking-wider font-medium">
          Deductions
        </div>
        {deductions.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-white/60">{row.label}</span>
            <span className="text-white/90 font-medium">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 pt-4 flex items-center justify-between">
        <span className="text-white/60 text-sm">Net Pay</span>
        <span className="text-2xl font-bold text-gradient">$4,900.00</span>
      </div>
    </div>
  );
}

function AttendanceMockup() {
  const statuses: { color: string; label: string }[] = [
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-amber-500/60", label: "H" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-white/10", label: "W" },
    { color: "bg-white/10", label: "W" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-blue-500/60", label: "L" },
    { color: "bg-blue-500/60", label: "L" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-white/10", label: "W" },
    { color: "bg-white/10", label: "W" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-red-500/60", label: "A" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-[oklch(0.555_0.163_48.998/0.7)]", label: "P" },
    { color: "bg-white/10", label: "W" },
    { color: "bg-white/10", label: "W" },
  ];

  return (
    <div className="glass rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-white/50 text-xs uppercase tracking-wider">
            Attendance
          </div>
          <div className="text-white font-semibold">May 2026</div>
        </div>
        <Clock className="size-5 text-white/40" />
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {statuses.map((s, i) => (
          <div
            key={i}
            className={cn(
              "aspect-square rounded-md flex items-center justify-center text-[10px] font-bold text-white/90",
              s.color
            )}
          >
            {s.label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-[oklch(0.555_0.163_48.998/0.7)]" />
          <span className="text-white/60">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-blue-500/60" />
          <span className="text-white/60">On Leave</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-amber-500/60" />
          <span className="text-white/60">Half Day</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-sm bg-red-500/60" />
          <span className="text-white/60">Absent</span>
        </div>
      </div>
    </div>
  );
}

function ShiftsMockup() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const rows = [
    { name: "Alex M.", shifts: ["Morning", "Morning", "Off", "Morning", "Morning"] },
    { name: "Priya R.", shifts: ["Evening", "Evening", "Evening", "Off", "Evening"] },
    { name: "Jordan T.", shifts: ["Night", "Night", "Night", "Night", "Off"] },
  ];

  const shiftColor = (shift: string) => {
    if (shift === "Morning")
      return "bg-[oklch(0.555_0.163_48.998/0.18)] text-[oklch(0.75_0.14_50)] border-[oklch(0.555_0.163_48.998/0.3)]";
    if (shift === "Evening")
      return "bg-amber-500/15 text-amber-300 border-amber-500/30";
    if (shift === "Night")
      return "bg-blue-500/15 text-blue-300 border-blue-500/30";
    return "bg-white/5 text-white/40 border-white/10";
  };

  return (
    <div className="glass rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-white/50 text-xs uppercase tracking-wider">
            Weekly Roster
          </div>
          <div className="text-white font-semibold">May 18 – 22, 2026</div>
        </div>
        <Users className="size-5 text-white/40" />
      </div>

      <div className="overflow-hidden rounded-xl border border-white/5">
        <table className="w-full text-xs">
          <thead className="bg-white/[0.03]">
            <tr>
              <th className="text-left p-2.5 text-white/50 font-medium">
                Employee
              </th>
              {days.map((d) => (
                <th
                  key={d}
                  className="text-center p-2.5 text-white/50 font-medium"
                >
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.name}
                className={cn(
                  "border-t border-white/5",
                  i % 2 === 1 && "bg-white/[0.02]"
                )}
              >
                <td className="p-2.5 text-white/80 font-medium whitespace-nowrap">
                  {row.name}
                </td>
                {row.shifts.map((s, j) => (
                  <td key={j} className="p-1.5 text-center">
                    <span
                      className={cn(
                        "inline-block w-full py-1 rounded-md text-[10px] font-medium border",
                        shiftColor(s)
                      )}
                    >
                      {s}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const MOCKUPS: Record<TabId, React.ComponentType> = {
  leave: LeaveMockup,
  payroll: PayrollMockup,
  attendance: AttendanceMockup,
  shifts: ShiftsMockup,
};

export function HrModules() {
  const [active, setActive] = useState<TabId>("leave");
  const Mockup = MOCKUPS[active];

  return (
    <section className="section-padding bg-[#050505]">
      <div className="container-marketing">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[oklch(0.555_0.163_48.998/0.12)] border border-[oklch(0.555_0.163_48.998/0.3)] text-[oklch(0.75_0.14_50)] text-xs font-medium uppercase tracking-wider mb-5">
            HR Suite
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            <span className="text-gradient">Built-in HR</span>
            <span className="text-gradient-white">. Not bolted on.</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl">
            Leave, payroll, attendance, and shift management — all connected to
            your time data.
          </p>
        </div>

        <div className="flex flex-col items-center w-full">
          <div role="tablist" className="glass rounded-xl p-1 inline-flex gap-1 mb-8">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active === tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "px-5 py-2.5 rounded-lg text-sm font-medium transition-all",
                  active === tab.id
                    ? "bg-[oklch(0.555_0.163_48.998/0.15)] text-[oklch(0.75_0.14_50)] border border-[oklch(0.555_0.163_48.998/0.3)]"
                    : "text-white/50 hover:text-white/80"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
              >
                <div className="order-2 lg:order-1">
                  <FeatureList items={FEATURES[active]} />
                </div>
                <div className="order-1 lg:order-2">
                  <Mockup />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HrModules;
