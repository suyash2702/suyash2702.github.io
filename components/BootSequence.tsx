"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  { text: "> Initializing Founder OS...", delay: 200 },
  { text: "> Loading experience modules...", delay: 600 },
  { text: "> Mounting build artifacts...", delay: 1000 },
  { text: "> Connecting neural pathways...", delay: 1350 },
  { text: "> All systems operational.", delay: 1700, accent: true },
];

export default function BootSequence({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    bootLines.forEach((line, i) => {
      timers.push(
        setTimeout(() => setVisibleLines(i + 1), line.delay)
      );
    });

    timers.push(setTimeout(() => setReady(true), 2100));
    timers.push(setTimeout(() => setExiting(true), 2600));
    timers.push(setTimeout(() => onComplete(), 3100));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-os-dark flex flex-col items-center justify-center"
        >
          {/* Subtle grid */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          <div className="relative z-10 max-w-md w-full px-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <span className="font-mono text-sm tracking-[0.3em] text-zinc-500">
                FOUNDER_OS
              </span>
            </motion.div>

            {/* Boot lines */}
            <div className="space-y-2 font-mono text-xs min-h-[120px]">
              {bootLines.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={
                    line.accent ? "text-os-accent" : "text-zinc-600"
                  }
                >
                  {line.text}
                </motion.div>
              ))}
              {visibleLines > 0 && visibleLines < bootLines.length && (
                <span className="typing-cursor typing-cursor-sm" />
              )}
            </div>

            {/* Ready indicator */}
            <AnimatePresence>
              {ready && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 flex items-center gap-2"
                >
                  <div className="status-dot" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-os-accent">
                    Ready
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress bar */}
            <div className="mt-6 h-px bg-zinc-900 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.4, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-os-accent/30 to-os-accent/60"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
