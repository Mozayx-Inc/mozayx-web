export type ScenarioId = "api" | "gpu" | "file";
export type OutcomeMode = "broken" | "normal";

export interface ScenarioOutcome {
  badge: string;
  tone: "jade" | "amber";
  headline: string;
  summary: string;
  authorized: string;
  paidToProvider: string;
  refunded: string;
  netCost: string;
  timeline: { label: string; status: "ok" | "alert" | "refund"; detail: string }[];
}

export interface ProtectionScenario {
  id: ScenarioId;
  label: string;
  provider: string;
  requestNote: string;
  outcomes: Record<OutcomeMode, ScenarioOutcome>;
}

export const PROTECTION_SCENARIOS: ProtectionScenario[] = [
  {
    id: "api",
    label: "API Call",
    provider: "Weather & Market API",
    requestNote: "Agent requests live forecast JSON",
    outcomes: {
      broken: {
        badge: "Refunded in 0.4s",
        tone: "amber",
        headline: "Broken response caught before payout",
        summary:
          "The API returned empty fields instead of valid JSON. Mozayx blocked settlement and returned your full payment.",
        authorized: "$0.50",
        paidToProvider: "$0.00",
        refunded: "$0.50",
        netCost: "$0.00",
        timeline: [
          { label: "Budget locked", status: "ok", detail: "$0.50 held safely" },
          { label: "Output checked", status: "alert", detail: "Missing required fields" },
          { label: "Instant refund", status: "refund", detail: "$0.50 returned to agent" },
        ],
      },
      normal: {
        badge: "Verified & settled",
        tone: "jade",
        headline: "Valid data delivered and settled",
        summary:
          "The response matched every format and freshness rule. Payment settled cleanly to the provider.",
        authorized: "$0.50",
        paidToProvider: "$0.50",
        refunded: "$0.00",
        netCost: "$0.50",
        timeline: [
          { label: "Budget locked", status: "ok", detail: "$0.50 held safely" },
          { label: "Output checked", status: "ok", detail: "All fields valid" },
          { label: "Settled", status: "ok", detail: "$0.50 paid to provider" },
        ],
      },
    },
  },
  {
    id: "gpu",
    label: "GPU Rental",
    provider: "Dedicated H100 Node",
    requestNote: "Agent rents 1 hour of compute, billed per minute",
    outcomes: {
      broken: {
        badge: "Unused funds + SLA credit",
        tone: "amber",
        headline: "GPU dropped at minute 30",
        summary:
          "The container went offline halfway through. Unused minutes unlocked immediately and SLA protection credited $20.00.",
        authorized: "$100.00",
        paidToProvider: "$30.00",
        refunded: "$70.00",
        netCost: "$30.00",
        timeline: [
          { label: "Minutes 1 to 30", status: "ok", detail: "Paid $50.00 for 30 min used" },
          { label: "Minute 31 outage", status: "alert", detail: "Health check failed" },
          { label: "Auto recovery", status: "refund", detail: "$50.00 unlocked + $20.00 credit" },
        ],
      },
      normal: {
        badge: "Full 60 min delivered",
        tone: "jade",
        headline: "Uninterrupted 1-hour compute run",
        summary:
          "Every minute passed health checks. The provider received full payment after the job finished.",
        authorized: "$100.00",
        paidToProvider: "$100.00",
        refunded: "$0.00",
        netCost: "$100.00",
        timeline: [
          { label: "Session opened", status: "ok", detail: "$100.00 budget authorized" },
          { label: "60 min streamed", status: "ok", detail: "All liveness checks passed" },
          { label: "Settled", status: "ok", detail: "$100.00 paid to provider" },
        ],
      },
    },
  },
  {
    id: "file",
    label: "File Download",
    provider: "Training Dataset Host",
    requestNote: "Agent downloads a 4 GB dataset archive",
    outcomes: {
      broken: {
        badge: "Full refund on timeout",
        tone: "amber",
        headline: "Download stalled before completion",
        summary:
          "The provider failed to deliver the complete file before the timeout window closed. Zero funds left your wallet.",
        authorized: "$12.00",
        paidToProvider: "$0.00",
        refunded: "$12.00",
        netCost: "$0.00",
        timeline: [
          { label: "Budget locked", status: "ok", detail: "$12.00 held safely" },
          { label: "Delivery check", status: "alert", detail: "Transfer timed out" },
          { label: "Full refund", status: "refund", detail: "$12.00 returned to agent" },
        ],
      },
      normal: {
        badge: "Checksum verified",
        tone: "jade",
        headline: "Complete archive delivered",
        summary:
          "Every chunk arrived intact and matched the provider's signed checksum.",
        authorized: "$12.00",
        paidToProvider: "$12.00",
        refunded: "$0.00",
        netCost: "$12.00",
        timeline: [
          { label: "Budget locked", status: "ok", detail: "$12.00 held safely" },
          { label: "Chunks verified", status: "ok", detail: "100% integrity match" },
          { label: "Settled", status: "ok", detail: "$12.00 paid to provider" },
        ],
      },
    },
  },
];

export interface PaymentModeOption {
  id: "per-call" | "per-session";
  tabLabel: string;
  title: string;
  subtitle: string;
  bullets: string[];
  exampleLabel: string;
  exampleValue: string;
}

export const PAYMENT_MODES: PaymentModeOption[] = [
  {
    id: "per-call",
    tabLabel: "Pay per call",
    title: "Exact protection for single API requests",
    subtitle:
      "Ideal for search, enrichment, weather, pricing, and inference endpoints where every call has a clear response.",
    bullets: [
      "Locks only the exact price of a single request",
      "Checks response format, required fields, and freshness",
      "Refunds automatically if the response is broken or empty",
    ],
    exampleLabel: "Best for",
    exampleValue: "REST APIs, LLM inference, market feeds",
  },
  {
    id: "per-session",
    tabLabel: "Pay per minute or stream",
    title: "Streaming budgets that stop the moment a job stops",
    subtitle:
      "Built for GPU containers, live data streams, and multi-gigabyte file downloads that run over minutes or hours.",
    bullets: [
      "Set one budget ceiling for the entire session",
      "Release payment in small time windows as work arrives",
      "Unused funds unlock back to your agent immediately on stop",
    ],
    exampleLabel: "Best for",
    exampleValue: "GPU rentals, live streams, large files",
  },
];

export interface ProviderPlan {
  id: "open" | "verified" | "sla";
  tabLabel: string;
  badge: string;
  headline: string;
  description: string;
  highlights: string[];
  snippet: string;
}

export const PROVIDER_PLANS: ProviderPlan[] = [
  {
    id: "open",
    tabLabel: "2-Minute SDK",
    badge: "Instant setup",
    headline: "Start accepting agent payments right away",
    description:
      "Wrap your existing endpoint with one middleware package. Every response automatically carries a signed delivery receipt.",
    highlights: [
      "Zero paperwork to test and ship",
      "Signed delivery receipts on every response",
      "Works with Node, Next.js, and standard HTTP servers",
    ],
    snippet: `import { protect } from "@mozayx/server";

export const GET = protect(handler, {
  priceUsd: 0.05,
});`,
  },
  {
    id: "verified",
    tabLabel: "Verified Provider",
    badge: "Refund-protected",
    headline: "Give buyers automatic refund confidence",
    description:
      "Verify your business domain and publish what your API guarantees. Buyers see you as a trusted, refund-backed provider.",
    highlights: [
      "No upfront bond required",
      "Clear machine-readable service guarantees",
      "Automatic buyer refunds when an outage happens",
    ],
    snippet: `export const contract = {
  maxResponseMs: 1200,
  format: "application/json",
  requiredFields: ["price", "updatedAt"],
};`,
  },
  {
    id: "sla",
    tabLabel: "Protected SLA",
    badge: "Verified + Protected",
    headline: "Stand out to autonomous enterprise agents",
    description:
      "Add SLA downtime protection to earn the Verified + Protected badge and win higher-value API and GPU workloads.",
    highlights: [
      "Verified + Protected badge in agent directories",
      "Instant SLA credits for mission-critical buyers",
      "Built for high-volume APIs and dedicated GPU hosts",
    ],
    snippet: `export const sla = {
  uptimeTarget: "99.9%",
  downtimeCredit: "20%",
  badge: "Verified + Protected",
};`,
  },
];

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "kyc",
    question: "Do I need to complete identity verification to use Mozayx?",
    answer:
      "No. Buyers simply fund a spending wallet and set per-call or daily spending limits. Only providers receiving payouts complete verification.",
  },
  {
    id: "gpu-stop",
    question: "What happens if a GPU rental or stream stops halfway?",
    answer:
      "You only pay for the minutes that were actually delivered. Any remaining session budget unlocks back to your wallet right away, and SLA-backed providers trigger an automatic credit.",
  },
  {
    id: "workloads",
    question: "What kinds of services can my AI agent pay for?",
    answer:
      "REST APIs, AI model inference, live data feeds, large file downloads, and dedicated GPU containers.",
  },
  {
    id: "refund-speed",
    question: "How fast do refunds happen when something breaks?",
    answer:
      "Objective failures like invalid formats, missing fields, or timed-out deliveries trigger an automatic refund in seconds with no support tickets.",
  },
];
