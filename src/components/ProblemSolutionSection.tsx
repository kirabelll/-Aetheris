import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const solutions = [
  {
    icon: "◈",
    title: "Local Inference",
    description:
      "Process data where it lives — inside the device, inside the facility, inside your network perimeter. No data leaves the edge node.",
    tag: "LATENCY → 0",
  },
  {
    icon: "⬡",
    title: "Model Sharding",
    description:
      "Split 175B+ parameter models across heterogeneous edge devices. Aetheris orchestrates each shard automatically — no manual partitioning.",
    tag: "SCALE → ∞",
  },
  {
    icon: "▣",
    title: "Secure Enclaves",
    description:
      "TEE-level hardware security isolates every inference job. Cryptographic attestation ensures code integrity end-to-end.",
    tag: "PRIVACY → MAX",
  },
];

export default function ProblemSolutionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solution" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Problem — sticky */}
          <div className="md:sticky md:top-32">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="text-xs font-mono-data text-primary uppercase tracking-widest mb-4 block">
                The Problem
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
                Cloud latency is the ceiling for real-time AI.
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                Every millisecond your model spends traversing a WAN is a
                millisecond your user waits. At scale, this becomes structural —
                a hard architectural limit baked into centralized cloud inference.
              </p>
              <div className="space-y-3">
                {[
                  "Round-trip latency: 60–200ms to nearest cloud region",
                  "Data egress costs scale with every query",
                  "Privacy regulations prohibit cloud transfer for sensitive data",
                  "Single-region outages cascade globally",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 w-1 h-1 rounded-full bg-destructive flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Solutions — scrolling cards */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <span className="text-xs font-mono-data text-primary uppercase tracking-widest mb-4 block">
                The Architecture
              </span>
            </motion.div>

            {solutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.1,
                  ease: "easeOut",
                }}
                className="p-6 rounded-sm border-etched surface-glass shadow-monolith group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl text-primary opacity-80">{s.icon}</span>
                  <span className="text-xs font-mono-data text-primary/60 tracking-widest">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
