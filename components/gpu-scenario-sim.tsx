"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";

type DemoState = "fail" | "pass";

export function GpuScenarioSim() {
  const [state, setState] = useState<DemoState>("fail");
  const isFail = state === "fail";

  return (
    <div
      id="simulator"
      className="mx-auto max-w-4xl scroll-mt-24 rounded-2xl border border-[#162435]/[0.08] bg-[#F9FAFB] p-6 sm:p-8"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#162435]">
            Example: 1-hour GPU rental ($50.00)
          </p>
          <p className="text-sm text-[#5B6878]">
            See what happens to your money in both cases.
          </p>
        </div>

        <SegmentedControl
          aria-label="Choose outcome"
          value={state}
          onValueChange={(next) => {
            if (next === "fail" || next === "pass") {
              setState(next);
            }
          }}
          className="grid w-full grid-cols-2 rounded-xl bg-[#ECEFF3] p-1 sm:inline-flex sm:w-auto"
        >
          <SegmentedControlIndicator className="rounded-lg bg-white shadow-xs" />
          <SegmentedControlItem
            value="fail"
            className="h-auto rounded-lg px-3.5 py-1.5 text-center text-xs font-medium text-[#5B6878] data-checked:font-semibold data-checked:text-[#162435] sm:text-sm"
          >
            GPU crashes halfway
          </SegmentedControlItem>
          <SegmentedControlItem
            value="pass"
            className="h-auto rounded-lg px-3.5 py-1.5 text-center text-xs font-medium text-[#5B6878] data-checked:font-semibold data-checked:text-[#162435] sm:text-sm"
          >
            Runs full hour
          </SegmentedControlItem>
        </SegmentedControl>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={state}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center"
        >
          <div className="rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(22,36,53,0.04)]">
            <p className="text-xs font-medium text-[#5B6878]">1. Agent locks</p>
            <p className="mt-1 font-mono text-lg font-semibold text-[#162435] tabular-nums">
              $50.00
            </p>
            <p className="mt-1 text-xs text-[#5B6878]">
              Held safely in your spending budget
            </p>
          </div>

          <ArrowRight
            className="hidden h-4 w-4 text-[#9AA5B4] sm:block"
            aria-hidden="true"
          />

          <div className="rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(22,36,53,0.04)]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck
                className={`h-4 w-4 ${isFail ? "text-[#E4843D]" : "text-[#428178]"}`}
                aria-hidden="true"
              />
              <p className="text-xs font-medium text-[#5B6878]">
                2. Mozayx checks
              </p>
            </div>
            <p className="mt-1 text-base font-semibold text-[#162435]">
              {isFail ? "Stopped at min 30" : "60 min verified"}
            </p>
            <p className="mt-1 text-xs text-[#5B6878]">
              {isFail
                ? "Health check detected outage"
                : "All liveness checks passed"}
            </p>
          </div>

          <ArrowRight
            className="hidden h-4 w-4 text-[#9AA5B4] sm:block"
            aria-hidden="true"
          />

          <div
            className={`rounded-xl p-4 shadow-[0_1px_2px_rgba(22,36,53,0.04)] ${
              isFail ? "bg-[#FFF7F0]" : "bg-[#F1F8F6]"
            }`}
          >
            <div className="flex items-center gap-1.5">
              {isFail ? (
                <RotateCcw
                  className="h-4 w-4 text-[#C6631B]"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="h-4 w-4 text-[#2B5E57]"
                  aria-hidden="true"
                />
              )}
              <p
                className={`text-xs font-medium ${
                  isFail ? "text-[#9A4B12]" : "text-[#2B5E57]"
                }`}
              >
                3. Outcome
              </p>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold text-[#162435] tabular-nums">
              {isFail ? "$25.00 refunded" : "$50.00 settled"}
            </p>
            <p className="mt-1 text-xs text-[#5B6878]">
              {isFail
                ? "Unused time unlocked automatically"
                : "Provider paid after completion"}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
