import { useRef, useEffect } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";

const COLS = 16;
const ROWS = 10;
const RADIUS = 180;

export default function NodeMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const totalDots = COLS * ROWS;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    const handleLeave = () => {
      mouseX.set(-9999);
      mouseY.set(-9999);
    };
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  useAnimationFrame(() => {
    const mx = mouseX.get();
    const my = mouseY.get();
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    dotsRef.current.forEach((dot, i) => {
      if (!dot) return;
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const dx = (col / (COLS - 1)) * w;
      const dy = (row / (ROWS - 1)) * h;
      const dist = Math.sqrt((mx - dx) ** 2 + (my - dy) ** 2);
      const intensity = Math.max(0, 1 - dist / RADIUS);
      const opacity = 0.12 + intensity * 0.88;
      const scale = 1 + intensity * 1.8;
      dot.style.opacity = String(opacity);
      dot.style.transform = `scale(${scale})`;
      dot.style.backgroundColor =
        intensity > 0.05
          ? `hsl(190 90% 50% / ${0.4 + intensity * 0.6})`
          : `hsl(0 0% 100% / 0.15)`;
    });
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        }}
      >
        {Array.from({ length: totalDots }).map((_, i) => (
          <div key={i} className="flex items-center justify-center">
            <div
              ref={(el) => { dotsRef.current[i] = el; }}
              className="w-[3px] h-[3px] rounded-full transition-none"
              style={{
                opacity: 0.12,
                backgroundColor: "hsl(0 0% 100% / 0.15)",
                willChange: "opacity, transform, background-color",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
