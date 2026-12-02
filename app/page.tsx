import Image from "next/image";
import {
  BadgeCheck,
  Check,
  FileCheck2,
  Lock,
  RotateCcw,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { MozayxNavbar } from "@/components/mozayx-navbar";
import { PartnerDialog } from "@/components/partner-dialog";
import { RiskFaqAccordion } from "@/components/risk-faq-accordion";
import {
  CAPABILITY_PILLARS,
  RESOLUTION_STAGES,
  type CapabilityId,
} from "@/lib/mozayx-data";

const CAPABILITY_ICONS: Record<CapabilityId, LucideIcon> = {
  "private-clearing": Lock,
  "delivery-verification": FileCheck2,
  "sla-protection": Zap,
  "provider-tiers": BadgeCheck,
  resolver: Scale,
};

const PROBLEM_COMPARISON = [
  {
    stage: "When agent pays",
    without: "Payment settles before your agent knows if the response is usable.",
    withMozayx:
      "Funds are held safely until the provider delivers what was promised.",
  },
  {
    stage: "When delivery fails",
    without:
      "Broken JSON, empty payloads, or crashed GPUs still cost full price.",
    withMozayx:
      "Every API response, file, and compute session is checked automatically.",
  },
  {
    stage: "Money outcome",
    without:
      "No chargebacks, no dispute process, and no way to recover lost funds.",
    withMozayx:
      "Failed or incomplete deliveries refund back to your agent in seconds.",
  },
] as const;

const HOW_IT_WORKS = [
  {
    icon: SlidersHorizontal,
    title: "1. Set spending limits",
    body: "Cap how much your AI agent can spend per request or per day. Your main balance stays safely behind your own key.",
  },
  {
    icon: ShieldCheck,
    title: "2. Pay as work arrives",
    body: "Pay per call for single API requests, or open a session budget for GPU rentals, live feeds, and large file downloads.",
  },
  {
    icon: RotateCcw,
    title: "3. Automatic refunds",
    body: "If a provider sends broken data, crashes mid-run, or never responds, Mozayx returns your money automatically.",
  },
] as const;

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#000000] text-[#FCF5EE]">
      <MozayxNavbar />

      <main>
        <section className="pt-20 pb-20 sm:pt-28 sm:pb-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#FCF5EE] sm:text-6xl sm:leading-[1.06]">
                AI agents can pay in milliseconds.{" "}
                <span className="text-[#B0F929]">
                  Now they have post-delivery protection.
                </span>
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#A9A7A0] sm:text-xl">
                Once an agent pays for an API call, dataset, stream, or GPU
                rental, there are no chargebacks. Mozayx adds private clearing,
                delivery verification, automatic refunds, and instant SLA
                recourse—so agents only pay when providers deliver what they
                promised.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <PartnerDialog
                  triggerLabel="Get Early Access"
                  triggerVariant="lime"
                  triggerClassName="px-6 py-3 text-sm sm:text-base"
                />
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center rounded-xl border border-[#FCF5EE]/15 px-6 py-3 text-sm font-medium text-[#FCF5EE] no-underline transition-colors hover:bg-[#FCF5EE]/[0.06] sm:text-base"
                >
                  Explore capabilities
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="the-problem"
          className="scroll-mt-20 border-t border-[#FCF5EE]/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#FCF5EE] sm:text-4xl">
                Why agents lose money today
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A9A7A0] sm:text-lg">
                Fast payment rails solve sending money. They do not protect your
                agent when a service fails to deliver.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-[#FCF5EE]/10 bg-[#0B0D0F]">
              <div className="hidden grid-cols-[190px_1fr_1fr] border-b border-[#FCF5EE]/10 md:grid">
                <div className="px-6 py-4 text-xs font-medium tracking-wider text-[#A9A7A0] uppercase">
                  Stage
                </div>
                <div className="flex items-center gap-2 border-l border-[#FCF5EE]/10 px-6 py-4 text-sm font-semibold text-[#A9A7A0]">
                  <X className="h-4 w-4 text-[#A9A7A0]" aria-hidden="true" />
                  Without Mozayx
                </div>
                <div className="flex items-center gap-2 border-l border-[#B0F929]/25 bg-[#B0F929]/[0.06] px-6 py-4 text-sm font-semibold text-[#B0F929]">
                  <Check className="h-4 w-4 text-[#B0F929]" aria-hidden="true" />
                  With Mozayx
                </div>
              </div>

              <div className="divide-y divide-[#FCF5EE]/10">
                {PROBLEM_COMPARISON.map((row) => (
                  <div
                    key={row.stage}
                    className="grid md:grid-cols-[190px_1fr_1fr]"
                  >
                    <div className="px-6 pt-5 pb-2 text-xs font-semibold tracking-wider text-[#A9A7A0] uppercase md:flex md:items-center md:py-6">
                      {row.stage}
                    </div>

                    <div className="flex items-start gap-3 px-6 py-3 md:border-l md:border-[#FCF5EE]/10 md:py-6">
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A9A7A0]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="mb-1 block text-xs font-semibold text-[#A9A7A0] md:hidden">
                          Without Mozayx
                        </span>
                        <p className="text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
                          {row.without}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-[#B0F929]/[0.04] px-6 pt-3 pb-5 md:border-l md:border-[#B0F929]/25 md:py-6">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B0F929]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="mb-1 block text-xs font-semibold text-[#B0F929] md:hidden">
                          With Mozayx
                        </span>
                        <p className="text-sm leading-relaxed text-[#FCF5EE] sm:text-base">
                          {row.withMozayx}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="capabilities"
          className="scroll-mt-20 border-t border-[#FCF5EE]/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#FCF5EE] sm:text-4xl">
                Five capabilities built for autonomous commerce
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A9A7A0] sm:text-lg">
                Private clearing, continuous delivery verification, SLA
                protection, progressive provider trust, and automated dispute
                resolution in one layer.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {CAPABILITY_PILLARS.map((pillar, index) => {
                const Icon = CAPABILITY_ICONS[pillar.id];
                const isFeatured = index === CAPABILITY_PILLARS.length - 1;
                return (
                  <article
                    key={pillar.id}
                    className={`rounded-2xl border border-[#FCF5EE]/10 bg-[#0B0D0F] p-7 sm:p-8 ${
                      isFeatured ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#B0F929] uppercase">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {pillar.badge}
                      </span>
                      <span className="rounded-full border border-[#FCF5EE]/10 px-3 py-1 text-xs text-[#A9A7A0]">
                        {pillar.audienceLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#FCF5EE]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
                      {pillar.summary}
                    </p>

                    <ul
                      className={`mt-5 gap-2.5 ${
                        isFeatured
                          ? "grid sm:grid-cols-3 sm:gap-4"
                          : "space-y-2.5"
                      }`}
                    >
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#B0F929]"
                            aria-hidden="true"
                          />
                          <span className="text-sm leading-relaxed text-[#FCF5EE]/90">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="mt-16 rounded-2xl border border-[#FCF5EE]/10 bg-[#0B0D0F] p-7 sm:p-8">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold tracking-wider text-[#B0F929] uppercase">
                  The Resolver
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#FCF5EE]">
                  Three-stage dispute resolution without support tickets
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
                  Every claim moves through the fastest path that matches the
                  evidence—from instant automated refunds to structured escalation.
                </p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {RESOLUTION_STAGES.map((item) => (
                  <div
                    key={item.stage}
                    className="rounded-xl border border-[#FCF5EE]/10 bg-[#000000]/60 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-[#A9A7A0] uppercase">
                        {item.stage}
                      </span>
                      <span className="rounded-full bg-[#B0F929]/12 px-2.5 py-0.5 text-xs font-medium text-[#B0F929]">
                        {item.speed}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold text-[#FCF5EE]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A9A7A0]">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[#FCF5EE]/10 pt-4">
                      {item.triggers.map((trigger) => (
                        <li
                          key={trigger}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#FCF5EE]/85"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B0F929]"
                            aria-hidden="true"
                          />
                          <span>{trigger}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-20 border-t border-[#FCF5EE]/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#FCF5EE] sm:text-4xl">
                How Mozayx solves it
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A9A7A0] sm:text-lg">
                Three steps between your agent wallet and any paid service.
              </p>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {HOW_IT_WORKS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title}>
                    <Icon
                      className="h-6 w-6 text-[#B0F929]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-[#FCF5EE]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#FCF5EE]/10 bg-[#0B0D0F] p-7 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <h3 className="text-xl font-semibold text-[#FCF5EE]">
                  Run an API or GPU service?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
                  Accept protected agent payments, publish clear uptime and
                  output guarantees, and earn a Verified badge so autonomous
                  agents choose you first.
                </p>
              </div>
              <PartnerDialog
                triggerLabel="Partner with us"
                triggerVariant="outline"
                triggerClassName="shrink-0 px-5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="scroll-mt-20 border-t border-[#FCF5EE]/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-4 lg:col-span-4">
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#FCF5EE]">
                  Questions, answered.
                </h2>
                <p className="text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
                  Clear answers about private clearing, output guarantees, SLA
                  credits, provider tiers, and automated resolution.
                </p>
                <div className="pt-2">
                  <PartnerDialog
                    triggerLabel="Get Early Access"
                    triggerVariant="lime"
                    triggerClassName="px-5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <RiskFaqAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#FCF5EE]/10 bg-[#000000] py-10">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Mozayx"
              width={125}
              height={32}
              unoptimized
              className="h-7 w-auto object-contain sm:h-8"
            />
            <span className="text-sm text-[#A9A7A0]">
              Payment protection for AI agents.
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A9A7A0]"
          >
            <a
              href="#the-problem"
              className="text-[#A9A7A0] no-underline transition-colors hover:text-[#FCF5EE]"
            >
              The problem
            </a>
            <a
              href="#capabilities"
              className="text-[#A9A7A0] no-underline transition-colors hover:text-[#FCF5EE]"
            >
              Capabilities
            </a>
            <a
              href="#how-it-works"
              className="text-[#A9A7A0] no-underline transition-colors hover:text-[#FCF5EE]"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="text-[#A9A7A0] no-underline transition-colors hover:text-[#FCF5EE]"
            >
              FAQ
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
