"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
} from "@/components/SectionWrapper";
import { nowRunning } from "@/data/portfolio";

function TypingLine({
  label,
  value,
  status,
  delay,
  inView,
}: {
  label: string;
  value: string;
  status: "active" | "idle";
  delay: number;
  inView: boolean;
}) {
  const [displayedValue, setDisplayedValue] = useState("");
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const startTimeout = setTimeout(() => {
      setTyping(true);
      let i = 0;
      const interval = setInterval(() => {
        if (i < value.length) {
          setDisplayedValue(value.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          setTyping(false);
          clearInterval(interval);
        }
      }, 18);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [inView, value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.3, delay: delay / 1000 }}
      className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.01] transition-colors"
    >
      <div className="flex items-center gap-2 shrink-0 pt-0.5">
        <div
          className={
            status === "active"
              ? "status-dot"
              : "status-dot status-dot-idle"
          }
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600 w-28 sm:w-36">
          {label}
        </span>
      </div>
      <span className="text-sm text-zinc-300 leading-relaxed">
        {inView ? displayedValue : value}
        {typing && <span className="typing-cursor typing-cursor-sm" />}
        {done && !typing && ""}
      </span>
    </motion.div>
  );
}

function TerminalCommandTyping({ inView }: { inView: boolean }) {
  const command = "suyash@founder-os ~ status --all";
  const [displayed, setDisplayed] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < command.length) {
          setDisplayed(command.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setCursorVisible(false), 500);
        }
      }, 30);
      return () => clearInterval(interval);
    }, 200);
    return () => clearTimeout(timeout);
  }, [inView]);

  return (
    <span className="font-mono text-[10px] text-zinc-600 ml-2">
      {inView ? displayed : command}
      {inView && cursorVisible && (
        <span className="typing-cursor typing-cursor-sm" />
      )}
    </span>
  );
}

export default function NowRunning() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="now">
      <SectionLabel>Now Running</SectionLabel>
      <SectionTitle>Live Status</SectionTitle>

      <div className="mt-12" ref={ref}>
        <div className="os-panel rounded-xl overflow-hidden border border-white/[0.06] border-pulse">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.04] bg-white/[0.01]">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <TerminalCommandTyping inView={inView} />
          </div>

          {/* Data stream background */}
          <div className="relative">
            <div className="absolute inset-0 data-stream pointer-events-none" />
            <div className="divide-y divide-white/[0.03] relative">
              {nowRunning.items.map((item, index) => (
                <TypingLine
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  status={item.status}
                  delay={800 + index * 400}
                  inView={inView}
                />
              ))}
            </div>
          </div>

          {/* Terminal footer */}
          <div className="px-5 py-3 border-t border-white/[0.04] bg-white/[0.01]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 3.5, duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <span className="font-mono text-[10px] text-os-accent/50">
                ▸
              </span>
              <span className="font-mono text-[10px] text-zinc-600">
                pid: 2702 · uptime: 7y · mem: optimal
              </span>
              <span className="font-mono text-[10px] text-zinc-700 ml-auto flex items-center gap-1.5">
                <span className="status-dot" />
                all systems nominal
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
