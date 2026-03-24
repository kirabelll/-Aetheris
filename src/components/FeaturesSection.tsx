import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const jsonConfig = `{
  "model": "llama-3-70b",
  "shards": 8,
  "nodes": [
    { "id": "edge-na-01", "region": "us-east" },
    { "id": "edge-eu-03", "region": "eu-west" }
  ],
  "latency_target_ms": 1,
  "enclave": true
}`;

const allConfigLines = jsonConfig.split("\n");

function getLineClass(line: string): string {
  if (
    line.includes('"model"') ||
    line.includes('"shards"') ||
    line.includes('"nodes"') ||
    line.includes('"latency_target_ms"') ||
    line.includes('"enclave"')
  )
    return "text-primary/80";
  if (line.includes('"id"') || line.includes('"region"'))
    return "text-foreground/70";
  return "text-muted-foreground";
}

function TerminalCard() {
  const [lines, setLines] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < allConfigLines.length) {
        const line = allConfigLines[i] ?? "";
        setLines((prev) => [...prev, line]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 120);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div ref={ref} className="mt-4 rounded-sm border-etched bg-background overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border">
        <span className="w-2 h-2 rounded-full bg-destructive/60" />
        <span className="w-2 h-2 rounded-full bg-yellow-500/40" />
        <span className="w-2 h-2 rounded-full bg-primary/40" />
        <span className="ml-2 text-xs text-muted-foreground font-mono-data">deploy.json</span>
      </div>
      <pre className="p-4 text-xs font-mono-data text-muted-foreground leading-relaxed overflow-x-auto min-h-[140px]">
        {lines.map((line, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <span className="text-primary/40 select-none mr-3">
              {String(idx + 1).padStart(2, " ")}
            </span>
            <span className={getLineClass(line)}>{line}</span>
          </motion.div>
        ))}
        {lines.length < allConfigLines.length && (
          <span className="inline-block w-2 h-4 bg-primary/60 animate-pulse" />
        )}
      </pre>
    </div>
  );
}

function NodeCounter() {
  const [count, setCount] = useState(14800);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const target = 14821;
    let current = 14800;
    const step = () => {
      current += 1;
      setCount(current);
      if (current < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView]);

  return (
    <div ref={ref} className="mt-4 p-4 rounded-sm border-etched bg-background">
      <div className="text-xs text-muted-foreground font-mono-data uppercase tracking-widest mb-2">
        ● LIVE — Active Nodes
      </div>
      <div className="font-mono-data text-4xl font-semibold text-primary">
        {count.toLocaleString()}
      </div>
      <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: "0%" }}
          animate={inView ? { width: "87%" } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        />
      </div>
      <div className="mt-2 text-xs text-muted-foreground font-mono-data">
        87% global coverage · <span className="text-primary">↑ 3 nodes/min</span>
      </div>
    </div>
  );
}

const frameworkLogos = [
  { name: "PyTorch", symbol: "⬥" },
  { name: "TensorFlow", symbol: "◈" },
  { name: "ONNX", symbol: "⬡" },
  { name: "JAX", symbol: "▣" },
];

// Feature metadata — visuals are render functions to avoid top-level JSX hooks violation
const featureDefs = [
  {
    tag: "ORCHESTRATION",
    title: "Automated Deployment",
    desc: "Define your model config in JSON. Aetheris handles sharding, node assignment, and failover — automatically.",
    renderVisual: () => <TerminalCard />,
    span: "md:col-span-2",
  },
  {
    tag: "RELIABILITY",
    title: "99.99% Uptime",
    desc: "Self-healing node mesh with real-time health monitoring and automatic shard redistribution.",
    renderVisual: () => <NodeCounter />,
    span: "",
  },
  {
    tag: "COMPATIBILITY",
    title: "Universal Runtime",
    desc: "Runs any model from any framework, no conversion overhead.",
    renderVisual: () => (
      <div className="mt-4 grid grid-cols-2 gap-3">
        {frameworkLogos.map((f) => (
          <div
            key={f.name}
            className="flex items-center gap-2 p-3 rounded-sm border-etched bg-background text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <span className="text-lg">{f.symbol}</span>
            <span className="text-sm font-mono-data">{f.name}</span>
          </div>
        ))}
      </div>
    ),
    span: "",
  },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="py-32" ref={ref}>
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono-data text-primary uppercase tracking-widest mb-4 block">
            Platform Capabilities
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Built for production-grade inference.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {featureDefs.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
              className={`p-6 rounded-sm border-etched surface-glass shadow-monolith ${f.span}`}
            >
              <span className="text-xs font-mono-data text-primary/60 uppercase tracking-widest">
                {f.tag}
              </span>
              <h3 className="font-display text-xl text-foreground mt-2 mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              {f.renderVisual()}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
