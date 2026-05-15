"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type PricingTier = {
  name: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  priceLabel?: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const tiers: PricingTier[] = [
  {
    name: "Starter",
    monthlyPrice: 8,
    annualPrice: 6.4,
    description: "For small teams getting started.",
    features: [
      "Up to 10 seats",
      "Time tracking",
      "Activity monitoring",
      "Screenshots",
      "Basic reports",
      "Email support",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Growth",
    monthlyPrice: 15,
    annualPrice: 12,
    description: "Everything you need to run a modern workforce.",
    features: [
      "Everything in Starter",
      "Unlimited seats",
      "HR Suite (Leave, Attendance, Shifts)",
      "Payroll",
      "Employee records",
      "Priority support",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    annualPrice: null,
    priceLabel: "Custom",
    description: "Tailored to your scale and compliance needs.",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "SSO / SAML2",
      "Dedicated account manager",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState<boolean>(false);

  return (
    <section id="pricing" className="section-padding bg-[#080808]">
      <div className="container-marketing">
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-[oklch(0.75_0.15_55)] font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Simple, transparent <span className="text-gradient">pricing</span>
          </h2>
          <p className="text-white/60 text-lg mt-5 max-w-xl">
            One price per seat. Everything included.
          </p>

          {/* Billing toggle */}
          <div className="mt-10 inline-flex items-center gap-3">
            <div className="glass rounded-full p-1 flex items-center">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all",
                  !annual
                    ? "bg-[oklch(0.555_0.163_48.998)] text-white shadow-[0_0_20px_oklch(0.555_0.163_48.998/0.4)]"
                    : "text-white/60 hover:text-white"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                  annual
                    ? "bg-[oklch(0.555_0.163_48.998)] text-white shadow-[0_0_20px_oklch(0.555_0.163_48.998/0.4)]"
                    : "text-white/60 hover:text-white"
                )}
              >
                Annual
                <span
                  className={cn(
                    "text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                    annual
                      ? "bg-white/20 text-white"
                      : "bg-green-500/15 text-green-400 border border-green-500/30"
                  )}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => {
            const isCustom = tier.monthlyPrice === null;
            const price = annual ? tier.annualPrice : tier.monthlyPrice;
            const compareTo = annual ? tier.monthlyPrice : null;

            return (
              <motion.div
                key={tier.name}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={cn(
                  "relative glass rounded-2xl p-8 flex flex-col",
                  tier.featured &&
                    "border-[oklch(0.555_0.163_48.998/0.5)] shadow-[0_0_40px_oklch(0.555_0.163_48.998/0.15)]"
                )}
              >
                {tier.featured && (
                  <span className="absolute -top-3 right-6 bg-[oklch(0.555_0.163_48.998)] text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-[0_0_20px_oklch(0.555_0.163_48.998/0.5)]">
                    Most Popular
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-white">
                    {tier.name}
                  </h3>
                  <p className="text-sm text-white/50 mt-1">
                    {tier.description}
                  </p>
                </div>

                <div className="mb-6">
                  {isCustom ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-white">
                        {tier.priceLabel}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-white">
                          ${price}
                        </span>
                        <span className="text-white/50 text-lg">
                          /seat/mo
                        </span>
                      </div>
                      {annual && compareTo !== null && (
                        <p className="text-sm text-white/40 mt-2">
                          <span className="line-through">${compareTo}/mo</span>{" "}
                          <span className="text-green-400">
                            Save ${((compareTo - (price ?? 0)) * 12).toFixed(0)}/seat/year
                          </span>
                        </p>
                      )}
                      {!annual && (
                        <p className="text-sm text-white/40 mt-2">
                          Billed monthly
                        </p>
                      )}
                    </>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-white/70"
                    >
                      <CheckCircle2 className="size-4 text-green-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={cn(
                    "w-full py-3 px-5 rounded-xl font-medium text-sm transition-all",
                    tier.featured
                      ? "bg-[oklch(0.555_0.163_48.998)] text-white shadow-[0_0_30px_oklch(0.555_0.163_48.998/0.4)] hover:shadow-[0_0_40px_oklch(0.555_0.163_48.998/0.6)] hover:brightness-110"
                      : "border border-white/15 text-white hover:bg-white/5 hover:border-white/30"
                  )}
                >
                  {tier.cta}
                </button>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center text-white/40 text-sm mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
