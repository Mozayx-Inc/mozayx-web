"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";

interface PartnerDialogProps {
  triggerLabel?: string;
  triggerVariant?: "lime" | "outline";
  triggerClassName?: string;
}

export function PartnerDialog({
  triggerLabel = "Get Early Access",
  triggerVariant = "lime",
  triggerClassName = "",
}: PartnerDialogProps) {
  const [role, setRole] = useState<"buyer" | "provider">("buyer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [workload, setWorkload] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setWorkload("");
    setSubmitted(false);
  }

  const triggerStyles =
    triggerVariant === "lime"
      ? "bg-[#B0F929] text-[#000000] hover:bg-[#9CE21E]"
      : "border border-[#FCF5EE]/20 bg-transparent text-[#FCF5EE] hover:bg-[#FCF5EE]/[0.06]";

  return (
    <Dialog>
      <DialogTrigger
        className={`inline-flex cursor-pointer items-center justify-center rounded-xl font-semibold transition-colors ${triggerStyles} ${triggerClassName}`}
      >
        {triggerLabel}
      </DialogTrigger>

      <DialogBackdrop className="fixed inset-0 z-50 bg-[#000000]/75 backdrop-blur-xs" />

      <DialogContent className="fixed inset-0 z-50 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md overflow-y-auto rounded-2xl border border-[#FCF5EE]/12 bg-[#0B0D0F] p-6 text-[#FCF5EE] shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <DialogTitle className="text-lg font-semibold tracking-[-0.02em] text-[#FCF5EE]">
              {submitted ? "Request received" : "Get early access"}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-[#A9A7A0]">
              {submitted
                ? "We will send your sandbox invite shortly."
                : "Tell us what you are building and we will set up your account."}
            </DialogDescription>
          </div>
          <DialogClose
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#16191D] text-[#A9A7A0] transition-colors hover:bg-[#1F2329] hover:text-[#FCF5EE]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </DialogClose>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-5 rounded-xl border border-[#B0F929]/30 bg-[#B0F929]/[0.07] p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B0F929]"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm text-[#FCF5EE]">
                <p className="font-semibold">
                  {name} ({role === "buyer" ? "Agent Builder" : "API / GPU Provider"})
                </p>
                <p className="text-[#A9A7A0]">{email}</p>
                {workload ? (
                  <p className="pt-1 text-[#A9A7A0]">{workload}</p>
                ) : null}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-lg border border-[#FCF5EE]/15 bg-transparent px-3.5 py-2 text-xs font-medium text-[#FCF5EE] hover:bg-[#FCF5EE]/[0.06]"
              >
                Submit another
              </button>
              <DialogClose className="cursor-pointer rounded-lg bg-[#B0F929] px-4 py-2 text-xs font-semibold text-[#000000] hover:bg-[#9CE21E]">
                Done
              </DialogClose>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Field>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-[#A9A7A0]">
                I am building as
              </FieldLabel>
              <SegmentedControl
                value={role}
                onValueChange={(next) => {
                  if (next === "buyer" || next === "provider") setRole(next);
                }}
                className="grid w-full grid-cols-2 rounded-xl bg-[#16191D] p-1"
              >
                <SegmentedControlIndicator className="rounded-lg bg-[#000000] shadow-xs" />
                <SegmentedControlItem
                  value="buyer"
                  className="h-auto rounded-lg px-3 py-2 text-center text-xs font-medium text-[#A9A7A0] data-checked:font-semibold data-checked:text-[#FCF5EE] sm:text-sm"
                >
                  Agent Builder
                </SegmentedControlItem>
                <SegmentedControlItem
                  value="provider"
                  className="h-auto rounded-lg px-3 py-2 text-center text-xs font-medium text-[#A9A7A0] data-checked:font-semibold data-checked:text-[#FCF5EE] sm:text-sm"
                >
                  API / GPU Provider
                </SegmentedControlItem>
              </SegmentedControl>
            </Field>

            <Field>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-[#A9A7A0]">
                Your name
              </FieldLabel>
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-[#FCF5EE]/15 bg-[#000000] px-3.5 py-2.5 text-sm text-[#FCF5EE] placeholder:text-[#666560]"
              />
            </Field>

            <Field>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-[#A9A7A0]">
                Work email
              </FieldLabel>
              <Input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-[#FCF5EE]/15 bg-[#000000] px-3.5 py-2.5 text-sm text-[#FCF5EE] placeholder:text-[#666560]"
              />
            </Field>

            <Field>
              <FieldLabel className="mb-1.5 block text-xs font-medium text-[#A9A7A0]">
                What will your agents pay for? (optional)
              </FieldLabel>
              <Input
                value={workload}
                onChange={(e) => setWorkload(e.target.value)}
                placeholder="Market data APIs, GPU inference, file downloads"
                className="w-full rounded-xl border border-[#FCF5EE]/15 bg-[#000000] px-3.5 py-2.5 text-sm text-[#FCF5EE] placeholder:text-[#666560]"
              />
            </Field>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-[#B0F929] px-4 py-3 text-sm font-semibold text-[#000000] transition-colors hover:bg-[#9CE21E]"
              >
                Request access
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
