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

export type CapabilityId =
  | "private-clearing"
  | "delivery-verification"
  | "sla-protection"
  | "provider-tiers"
  | "resolver";

export interface CapabilityPillar {
  id: CapabilityId;
  badge: string;
  title: string;
  summary: string;
  audienceLabel: string;
  highlights: string[];
}

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "private-clearing",
    badge: "01 · Privacy & Budgets",
    title: "Private Clearing & Spend Controls",
    summary:
      "Set per-call and daily agent limits, pay per call or per minute, and settle privately so outside observers cannot map which buyer pays which provider.",
    audienceLabel: "For buyers & CFOs",
    highlights: [
      "Separate owner and agent keys enforce hard per-call and daily caps",
      "Pay per single API request or open a streaming per-minute session budget",
      "Private clearing prevents competitors from tracking your provider spend",
    ],
  },
  {
    id: "delivery-verification",
    badge: "02 · Output Guarantees",
    title: "Delivery Verification & Anti-Cheat",
    summary:
      "Enforce clear output guarantees across APIs, big files, live streams, and GPU compute—backed by continuous quality and liveness checks so broken or fabricated responses never get paid.",
    audienceLabel: "For autonomous workloads",
    highlights: [
      "Machine-readable guarantees for response format, required fields, and freshness",
      "Integrity checks for multi-gigabyte file downloads and timed stream windows",
      "Continuous quality and liveness checks catch silent or fabricated outputs",
    ],
  },
  {
    id: "sla-protection",
    badge: "03 · Recourse & Yield",
    title: "SLA Credits & Protection Pool",
    summary:
      "Receive instant downtime and failure credits on top of full refunds for protected workloads, backed by a dedicated Protection Pool where backers and opt-in buyers with idle funds earn yield.",
    audienceLabel: "For buyers & backers",
    highlights: [
      "Automatic SLA credits paid on top of full refunds when protected providers fail",
      "Buyer spending balances remain strictly isolated from Protection Pool risk",
      "Protection backers and opt-in idle buyer funds earn yield for backing SLAs",
    ],
  },
  {
    id: "provider-tiers",
    badge: "04 · Progressive Trust",
    title: "Verified Provider Tiers",
    summary:
      "Start testing with a 2-minute non-custodial SDK, upgrade to zero-bond refund-protected status, or post a bond for SLA-protected workloads—with business and domain verification before any payout leaves a vault.",
    audienceLabel: "For API & GPU providers",
    highlights: [
      "2-minute non-custodial SDK integration for immediate live testing",
      "Zero-bond Verified tier gives buyers automatic refund confidence",
      "Mandatory business and domain verification before any vault payout",
    ],
  },
  {
    id: "resolver",
    badge: "05 · Dispute Resolution",
    title: "Automated Dispute Resolution (The Resolver)",
    summary:
      "Resolve objective failures automatically in seconds, run evidence-backed reviews for subtle anomalies, and escalate high-value edge cases cleanly.",
    audienceLabel: "For every transaction",
    highlights: [
      "Instant automated refunds in seconds when formats, fields, or timeouts fail",
      "Signed delivery receipts ensure claims rely on proof, never guesswork",
      "Structured human escalation reserved for high-value edge cases",
    ],
  },
];

export interface ResolutionStage {
  stage: string;
  speed: string;
  title: string;
  description: string;
  triggers: string[];
}

export const RESOLUTION_STAGES: ResolutionStage[] = [
  {
    stage: "Stage 1",
    speed: "In seconds",
    title: "Instant Automated Resolution",
    description:
      "Objective failures resolve the moment a delivery check fails—returning funds and issuing SLA credits with zero support tickets.",
    triggers: [
      "Invalid format or missing required fields",
      "Timed-out API or large file transfer",
      "Mid-run GPU container health failure",
    ],
  },
  {
    stage: "Stage 2",
    speed: "Minutes",
    title: "Evidence-Backed Review",
    description:
      "Subtle quality anomalies and availability challenges are checked against provider-signed delivery receipts—never anyone's unverified word.",
    triggers: [
      "Stale or degraded output quality",
      "Disputed non-delivery availability checks",
      "Verified against signed delivery proof",
    ],
  },
  {
    stage: "Stage 3",
    speed: "Edge cases",
    title: "Human Escalation",
    description:
      "High-value or ambiguous disputes escalate to structured review with a complete, tamper-evident request and delivery record attached.",
    triggers: [
      "High-value enterprise workload claims",
      "Complex multi-window session disputes",
      "Full signed audit trail preserved",
    ],
  },
];

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "privacy",
    question: "Are my agent's payments and provider relationships public?",
    answer:
      "No. Mozayx settles payments through a private clearing layer so outside observers cannot map which buyer is paying which provider. Only your own owner key holds access to your encrypted spend history.",
  },
  {
    id: "output-guarantees",
    question: "How does Mozayx verify APIs, files, streams, and GPU compute?",
    answer:
      "Providers declare clear output guarantees—such as response format, required fields, freshness, file integrity, or uptime—and sign every delivery. Continuous quality and liveness checks ensure broken or fabricated responses do not get paid.",
  },
  {
    id: "sla-credits",
    question: "What is the difference between a refund and an SLA credit?",
    answer:
      "When a protected service fails or drops mid-run, unused funds refund immediately and an automatic SLA credit is paid on top from the dedicated Protection Pool. Buyer spending balances are strictly isolated and never used to cover other claims.",
  },
  {
    id: "provider-tiers",
    question: "How do API and GPU providers onboard and get verified?",
    answer:
      "Providers can start in 2 minutes with a non-custodial SDK, upgrade to a zero-bond Verified tier after completing business and domain verification, or post a bond to unlock SLA-protected status for mission-critical agent workloads.",
  },
  {
    id: "resolver",
    question: "How does The Resolver settle disputes without support tickets?",
    answer:
      "Objective failures like invalid data or timeouts resolve automatically in seconds. Subtle anomalies go through evidence-backed review using signed delivery receipts, while high-value edge cases escalate cleanly to human review.",
  },
  {
    id: "kyc",
    question: "Do buyers need identity verification to use Mozayx?",
    answer:
      "No. Buyers simply fund a spending balance and set per-call or daily spending limits. Only providers receiving payouts from Mozayx vaults complete business and domain verification.",
  },
];
