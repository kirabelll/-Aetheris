import { motion } from "framer-motion";
import NodeMap from "./NodeMap";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Node map background */}
      <div className="absolute inset-0 opacity-60 pointer-events-none md:pointer-events-auto">
        <NodeMap />
      </div>

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, hsl(190 90% 50% / 0.04) 0%, transparent 70%), radial-gradient(ellipse 100% 80% at 50% 50%, hsl(240 10% 3.9% / 0.6) 40%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
        {/* Badge */}
        <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-2 mb-8">
          <span className="px-3 py-1 rounded-sm border border-primary/30 surface-glass text-xs font-mono-data text-primary tracking-widest uppercase">
            Edge Intelligence Platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.15)}
          className="font-display text-foreground mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: 1.05 }}
        >
          Intelligence at the{" "}
          <span className="text-gradient-cyan">edge of thought.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          {...fadeUp(0.25)}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Aetheris shards and deploys large language models across distributed
          edge nodes.{" "}
          <span className="text-foreground/80">Zero latency. Total privacy. Infinite scale.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.35)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#cta"
            className="px-8 py-4 rounded-sm bg-primary text-primary-foreground font-medium text-sm tracking-wide transition-lift glow-primary"
          >
            Request Technical Demo
          </a>
          <a
            href="#solution"
            className="px-8 py-4 rounded-sm border border-border text-foreground font-medium text-sm tracking-wide transition-lift surface-glass"
          >
            View Architecture
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          {...fadeUp(0.45)}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "<1ms", label: "Inference latency" },
            { value: "175B+", label: "Parameter support" },
            { value: "99.99%", label: "Uptime SLA" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-mono-data text-2xl font-semibold text-primary mb-1">
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, hsl(var(--background)))",
        }}
      />
    </section>
  );
}
