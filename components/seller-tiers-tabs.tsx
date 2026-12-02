"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@ui-sdk/react/tabs";
import { PROVIDER_PLANS } from "@/lib/mozayx-data";

export function SellerTiersTabs() {
  const [planId, setPlanId] = useState<"open" | "verified" | "sla">("verified");

  const active =
    PROVIDER_PLANS.find((p) => p.id === planId) ?? PROVIDER_PLANS[0];

  return (
    <Tabs
      value={planId}
      onValueChange={(next) => {
        if (next === "open" || next === "verified" || next === "sla") {
          setPlanId(next);
        }
      }}
      className="w-full"
    >
      <TabsList
        aria-label="Provider options"
        className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#F3F5F8] p-1"
      >
        {PROVIDER_PLANS.map((plan) => {
          const isSelected = planId === plan.id;
          return (
            <TabsTab
              key={plan.id}
              value={plan.id}
              className={`h-auto rounded-lg border-0 px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "bg-white text-[#162435] shadow-xs"
                  : "text-[#5B6878] hover:text-[#162435]"
              }`}
            >
              {plan.tabLabel}
            </TabsTab>
          );
        })}
      </TabsList>

      <TabsPanel value={planId} className="pt-8 focus-visible:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-start gap-8 rounded-3xl bg-[#F8F9FB] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#428178]/12 px-3 py-1 text-xs font-semibold text-[#2B5E57]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {active.badge}
              </span>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#162435]">
                {active.headline}
              </h3>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#5B6878]">
                {active.description}
              </p>
              <ul className="space-y-3 pt-1">
                {active.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#428178] shadow-2xs">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-[#162435] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#162435] text-white shadow-[0_12px_32px_-8px_rgba(22,36,53,0.22)] lg:col-span-6">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="font-mono text-xs text-[#9BB0C5]">
                  server.ts
                </span>
                <span className="font-mono text-xs text-[#80CBBF]">
                  @mozayx/server
                </span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-[#E6EEF6]">
                <code>{active.snippet}</code>
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>
      </TabsPanel>
    </Tabs>
  );
}
