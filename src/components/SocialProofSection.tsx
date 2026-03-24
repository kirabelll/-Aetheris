import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const logos = [
  "NVIDIA",
  "AWS",
  "Cloudflare",
  "Arm",
  "Intel",
  "Qualcomm",
  "Cisco",
  "Oracle",
];

export default function SocialProofSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const doubled = [...logos, ...logos];

  return (
    <section className="py-20 border-y border-border overflow-hidden" ref={ref}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-center text-xs font-mono-data text-muted-foreground uppercase tracking-widest mb-8">
          Trusted infrastructure partners
        </p>

        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }}
          />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }}
          />

          <div className="flex animate-marquee w-max">
            {doubled.map((name, i) => (
              <div
                key={i}
                className="flex items-center justify-center px-12 py-2 group"
              >
                <span className="font-display text-xl font-semibold tracking-[-0.04em] text-foreground/20 group-hover:text-foreground/80 transition-all duration-300 cursor-default select-none whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
