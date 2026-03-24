import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="cta" className="py-40 relative overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, hsl(190 90% 50% / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 max-w-2xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-mono-data text-primary uppercase tracking-widest mb-6 block">
            Get Started
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-foreground mb-6">
            Ready to decentralize?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10">
            Join the engineers rethinking where AI runs. Our team will walk you
            through the full architecture, deployment pipeline, and security model.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="mailto:demo@aetheris.ai"
              className="w-full sm:w-auto px-8 py-4 rounded-sm bg-primary text-primary-foreground font-medium text-sm tracking-wide transition-lift glow-primary text-center"
            >
              Request Technical Demo
            </a>
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-4 rounded-sm border border-border surface-glass text-foreground font-medium text-sm tracking-wide transition-lift text-center"
            >
              Read the Whitepaper{" "}
              <span className="text-muted-foreground font-normal">(PDF, 4.2MB)</span>
            </a>
          </div>

          <p className="text-xs text-muted-foreground">
            No vendor lock-in. Deploy on your hardware.{" "}
            <a href="#" className="text-primary hover:underline">
              View Docs →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
