"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Check, Zap } from "lucide-react";
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@ui-sdk/react/tabs";
import { PAYMENT_MODES } from "@/lib/mozayx-data";

export function PaymentModesTabs() {
  const [modeId, setModeId] = useState<"per-call" | "per-session">("per-call");

  const active =
    PAYMENT_MODES.find((m) => m.id === modeId) ?? PAYMENT_MODES[0];

  return (
    <Tabs
      value={modeId}
      onValueChange={(next) => {
        if (next === "per-call" || next === "per-session") {
          setModeId(next);
        }
      }}
      className="w-full"
    >
      <TabsList
        aria-label="Payment modes"
        className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#F3F5F8] p-1"
      >
        {PAYMENT_MODES.map((mode) => {
          const isSelected = modeId === mode.id;
          return (
            <TabsTab
              key={mode.id}
              value={mode.id}
              className={`inline-flex h-auto items-center gap-2 rounded-lg border-0 px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "bg-white text-[#162435] shadow-xs"
                  : "text-[#5B6878] hover:text-[#162435]"
              }`}
            >
              {mode.id === "per-call" ? (
                <Zap className="h-4 w-4 text-[#E4843D]" aria-hidden="true" />
              ) : (
                <Activity
                  className="h-4 w-4 text-[#428178]"
                  aria-hidden="true"
                />
              )}
              {mode.tabLabel}
            </TabsTab>
          );
        })}
      </TabsList>

      <TabsPanel value={modeId} className="pt-8 focus-visible:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-start gap-8 rounded-3xl bg-[#F8F9FB] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="space-y-4 lg:col-span-6">
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#162435]">
                {active.title}
              </h3>
              <p className="max-w-[54ch] text-base leading-relaxed text-[#5B6878]">
                {active.subtitle}
              </p>
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm shadow-[0_1px_2px_rgba(22,36,53,0.04)]">
                <span className="font-medium text-[#162435]">
                  {active.exampleLabel}:
                </span>
                <span className="text-[#5B6878]">{active.exampleValue}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgba(22,36,53,0.04)] sm:p-7 lg:col-span-6">
              <ul className="space-y-4">
                {active.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#428178]/12 text-[#2B5E57]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-[#162435] sm:text-base">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </TabsPanel>
    </Tabs>
  );
}
