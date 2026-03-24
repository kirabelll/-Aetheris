import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const tiers = [
  {
    name: "Edge Starter",
    price: "$0",
    period: "forever",
    tag: "FREE TIER",
    description: "Evaluate Aetheris on your own hardware. No credit card required.",
    cta: "Deploy Now",
    ctaHref: "#cta",
    highlight: false,
    limits: [
      { label: "Edge nodes", value: "Up to 3" },
      { label: "Model size", value: "≤ 7B params" },
      { label: "Inference requests", value: "10K / month" },
      { label: "Shard partitions", value: "2 max" },
      { label: "SLA", value: "No SLA" },
    ],
    features: [
      "Manual node configuration",
      "Community support (GitHub)",
      "Local inference only",
      "ONNX runtime support",
      "Basic telemetry dashboard",
    ],
  },
  {
    name: "Platform",
    price: "$0.0012",
    period: "per 1K tokens",
    tag: "USAGE-BASED",
    description:
      "Production-grade edge inference with automated orchestration and priority support.",
    cta: "Start Free Trial",
    ctaHref: "#cta",
    highlight: true,
    limits: [
      { label: "Edge nodes", value: "Unlimited" },
      { label: "Model size", value: "Up to 70B params" },
      { label: "Inference requests", value: "Unlimited" },
      { label: "Shard partitions", value: "32 max" },
      { label: "SLA", value: "99.9% uptime" },
    ],
    features: [
      "Automated shard orchestration",
      "Priority email & Slack support",
      "Multi-region deployment",
      "PyTorch, TF, ONNX, JAX",
      "Advanced observability suite",
      "Audit logs (90-day retention)",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "talk to us",
    tag: "ENTERPRISE",
    description:
      "Dedicated infrastructure, custom SLAs, and white-glove onboarding for mission-critical deployments.",
    cta: "Request Technical Demo",
    ctaHref: "#cta",
    highlight: false,
    limits: [
      { label: "Edge nodes", value: "Unlimited + dedicated" },
      { label: "Model size", value: "175B+ params" },
      { label: "Inference requests", value: "Unlimited + burst" },
      { label: "Shard partitions", value: "Unlimited" },
      { label: "SLA", value: "99.99% uptime" },
    ],
    features: [
      "Dedicated node clusters",
      "24/7 engineering support",
      "Private cloud / air-gapped deploy",
      "Custom hardware integration",
      "TEE enclave + attestation",
      "Compliance pack (SOC 2, HIPAA)",
      "Custom data retention policy",
    ],
  },
];

const Check = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    className="flex-shrink-0 mt-0.5"
  >
    <path
      d="M2.5 7L5.5 10L11.5 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function PricingSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="py-32 relative" ref={ref}>
      {/* Subtle top separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-border" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono-data text-primary uppercase tracking-widest mb-4 block">
            Pricing
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Pay for what runs.
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
            No per-seat licenses. No hidden egress fees. You pay for inference
            tokens — nothing else.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-4 items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
              className={`relative flex flex-col rounded-sm overflow-hidden ${
                tier.highlight
                  ? "border border-primary/40 shadow-[0_0_40px_hsl(190_90%_50%/0.12),0_20px_50px_rgba(0,0,0,0.5)]"
                  : "border-etched shadow-monolith"
              }`}
            >
              {/* Highlight glow strip */}
              {tier.highlight && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              )}

              {/* Card inner */}
              <div
                className={`flex flex-col flex-1 p-7 ${
                  tier.highlight ? "bg-[hsl(240_7%_7%)]" : "surface-glass"
                }`}
              >
                {/* Tag + name */}
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <span className="text-xs font-mono-data text-primary/60 uppercase tracking-widest block mb-1">
                      {tier.tag}
                    </span>
                    <h3 className="font-display text-xl text-foreground">
                      {tier.name}
                    </h3>
                  </div>
                  {tier.highlight && (
                    <span className="text-xs font-mono-data px-2 py-0.5 rounded-sm bg-primary/10 border border-primary/30 text-primary">
                      Popular
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="mb-5 pb-5 border-b border-border">
                  <div className="flex items-end gap-2">
                    <span
                      className={`font-display leading-none ${
                        tier.name === "Enterprise"
                          ? "text-3xl text-foreground"
                          : "text-4xl text-foreground"
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono-data pb-1">
                      {tier.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Limits table */}
                <div className="mb-5 space-y-2">
                  {tier.limits.map((l) => (
                    <div
                      key={l.label}
                      className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0"
                    >
                      <span className="text-xs text-muted-foreground font-mono-data">
                        {l.label}
                      </span>
                      <span
                        className={`text-xs font-mono-data ${
                          tier.highlight ? "text-primary" : "text-foreground/70"
                        }`}
                      >
                        {l.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Features list */}
                <ul className="space-y-2 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span
                        className={tier.highlight ? "text-primary" : "text-muted-foreground"}
                      >
                        <Check />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={tier.ctaHref}
                  className={`mt-auto w-full text-center py-3 px-6 rounded-sm text-sm font-medium tracking-wide transition-lift ${
                    tier.highlight
                      ? "bg-primary text-primary-foreground glow-primary"
                      : "border border-border surface-glass text-foreground hover:border-primary/40"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="text-center text-xs text-muted-foreground font-mono-data mt-8"
        >
          All plans include end-to-end encryption and SOC 2 Type I compliance.
          Enterprise pricing available for air-gapped deployments.{" "}
          <a href="#cta" className="text-primary hover:underline">
            Compare full specs →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
