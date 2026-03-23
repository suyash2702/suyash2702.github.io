"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "@/components/SectionWrapper";
import { timeline } from "@/data/portfolio";
import { ChevronDown } from "lucide-react";

function TimelineNode({
  item,
  index,
}: {
  item: (typeof timeline)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative pl-8 md:pl-12"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-os-border-light via-os-border to-transparent" />

      {/* Timeline dot */}
      <div className="absolute left-0 top-6 -translate-x-[3.5px]">
        <div className="w-[7px] h-[7px] rounded-full bg-os-accent ring-4 ring-os-dark" />
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left os-panel os-panel-hover rounded-xl p-6 cursor-pointer group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="font-mono text-xs text-os-accent/70 mb-1">
              {item.period}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-zinc-100 mb-1">
              {item.company}
            </h3>
            <p className="text-sm text-zinc-400">{item.role}</p>
          </div>
          <div
            className={`mt-1 text-zinc-600 transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
          >
            <ChevronDown size={18} />
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-white/[0.04]">
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {item.summary}
                </p>

                <div className="mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 block mb-2">
                    Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-xs font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.04]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 block mb-1">
                    Impact
                  </span>
                  <p className="text-sm text-zinc-400">{item.impact}</p>
                </div>

                <div className="bg-os-accent/5 border border-os-accent/10 rounded-lg px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-os-accent/60 block mb-1">
                    What Made It Interesting
                  </span>
                  <p className="text-sm text-zinc-300">{item.highlight}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

export default function CareerTimeline() {
  return (
    <SectionWrapper id="timeline">
      <SectionLabel>Journey Map</SectionLabel>
      <SectionTitle>Career Timeline</SectionTitle>
      <SectionDescription>
        Key chapters in building systems, products, and startups. Click to
        expand.
      </SectionDescription>

      <div className="mt-12 space-y-6">
        {timeline.map((item, index) => (
          <TimelineNode key={item.id} item={item} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
