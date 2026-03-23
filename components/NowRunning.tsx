"use client";

import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
} from "@/components/SectionWrapper";
import { nowRunning } from "@/data/portfolio";

export default function NowRunning() {
  return (
    <SectionWrapper id="now">
      <SectionLabel>Now Running</SectionLabel>
      <SectionTitle>Live Status</SectionTitle>

      <div className="mt-12">
        <div className="os-panel rounded-xl overflow-hidden border border-white/[0.06]">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.04] bg-white/[0.01]">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            </div>
            <span className="font-mono text-[10px] text-zinc-600 ml-2">
              suyash@founder-os ~ status
            </span>
          </div>

          {/* Status rows */}
          <div className="divide-y divide-white/[0.03]">
            {nowRunning.items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.01] transition-colors"
              >
                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                  <div
                    className={`${
                      item.status === "active"
                        ? "status-dot"
                        : "status-dot status-dot-idle"
                    }`}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600 w-28 sm:w-36">
                    {item.label}
                  </span>
                </div>
                <span className="text-sm text-zinc-300 leading-relaxed">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Terminal footer */}
          <div className="px-5 py-3 border-t border-white/[0.04] bg-white/[0.01]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-os-accent/50">
                ▸
              </span>
              <span className="font-mono text-[10px] text-zinc-600">
                last updated: today
              </span>
              <span className="font-mono text-[10px] text-zinc-700 ml-auto">
                all systems nominal
              </span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
