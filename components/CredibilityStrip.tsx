"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "@/data/portfolio";
import GlowCard from "@/components/GlowCard";

function AnimatedValue({ value, inView }: { value: string; inView: boolean }) {
  const isNumeric = /^\d+\+?$/.test(value);
  const [displayedNum, setDisplayedNum] = useState(0);
  const targetNum = parseInt(value.replace("+", ""), 10);
  const hasPlusSign = value.includes("+");

  useEffect(() => {
    if (!inView || !isNumeric) return;

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * targetNum);
      setDisplayedNum(start);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, [inView, isNumeric, targetNum]);

  if (!isNumeric) {
    return (
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {value}
      </motion.span>
    );
  }

  return (
    <span>
      {inView ? displayedNum : 0}
      {hasPlusSign && "+"}
    </span>
  );
}

export default function CredibilityStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative px-6 md:px-12 lg:px-20 py-16">
      {/* Animated divider above */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="section-divider" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <GlowCard className="p-6 h-full">
                <div className="text-3xl font-bold text-os-accent mb-1 font-mono tabular-nums">
                  <AnimatedValue value={stat.value} inView={inView} />
                </div>
                <div className="text-sm font-medium text-zinc-200 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-600">{stat.detail}</div>

                {/* Mini progress indicator */}
                <div className="mt-4 h-px bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.5,
                      delay: 0.3 + index * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full bg-gradient-to-r from-os-accent/20 to-os-accent/50"
                  />
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated divider below */}
      <div className="max-w-7xl mx-auto mt-12">
        <div className="section-divider" />
      </div>
    </section>
  );
}
