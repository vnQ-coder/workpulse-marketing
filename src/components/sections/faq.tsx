"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type FaqItem = {
  q: string;
  a: string;
};

const faqs: FaqItem[] = [
  {
    q: "Is Tempo really free to try?",
    a: "Yes — every plan starts with a 14-day free trial, no credit card required. You get full access to all features including the HR suite.",
  },
  {
    q: "How does the offline time tracking work?",
    a: "The desktop agent writes to a local SQLite database first, before calling our API. If you go offline, time keeps recording locally. When you reconnect, everything syncs automatically — no data is ever lost.",
  },
  {
    q: "Does it work on Windows and macOS?",
    a: "Yes. The desktop agent supports macOS (Intel and Apple Silicon) and Windows 10/11. Linux is on our roadmap.",
  },
  {
    q: "Can employees see their own screenshots?",
    a: "Yes. Employees have full access to their own screenshots, time entries, and activity data. Managers can see their team's data; admins see the whole org.",
  },
  {
    q: "How is pricing calculated?",
    a: 'Per active seat, per month. A "seat" is one employee who tracks time. Admins and managers who don\'t track time are free.',
  },
  {
    q: "Can I migrate from Hubstaff or Time Doctor?",
    a: "Yes. We provide a migration guide and CSV import for time entries. Our team assists Enterprise customers with full data migration.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Screenshots are stored in S3 with signed URLs. We are GDPR-compliant.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "You get a 30-day export window after cancellation. We export everything: time entries, screenshots metadata, HR records, payslips.",
  },
];

function FaqItem({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  return (
    <div className={cn("glass rounded-xl mb-2 overflow-hidden transition-colors", open && "border-white/20")}>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="group w-full flex justify-between items-center px-6 py-4 text-left text-white/90 font-medium hover:text-white transition-colors"
      >
        <span className="text-base">{item.q}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            "size-5 text-white/50 shrink-0 ml-4 transition-transform duration-300",
            open && "rotate-180 text-[oklch(0.75_0.15_55)]"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-white/60 text-sm leading-relaxed">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="section-padding bg-[#080808]">
      <div className="container-marketing">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-[oklch(0.75_0.15_55)] font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Questions, <span className="text-gradient">answered</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((item, i) => (
            <FaqItem
              key={i}
              item={item}
              open={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
