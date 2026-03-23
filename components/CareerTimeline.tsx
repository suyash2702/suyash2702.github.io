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
import GlowCard from "@/components/GlowCard";

function TimelineNode({
  item,
  index,
  isLast,
}: {
  item: (typeof timeline)[0];
  index: number;
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative pl-10 md:pl-14"
    >
      {/* Timeline line — animated growth */}
      <motion.div
        initial={{ height: 0 }}
        whileInView={{ height: "100%" }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          delay: index * 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute left-[3px] top-0 w-px bg-gradient-to-b from-os-accent/30 via-os-border-light to-transparent"
        style={{ maxHeight: isLast ? "50%" : "100%" }}
      />

      {/* Timeline dot — pulsing */}
      <div className="absolute left-0 top-7 -translate-x-[0px]">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: index * 0.15 + 0.2,
          }}
          className="relative"
        >
          <div className="w-[7px] h-[7px] rounded-full bg-os-accent ring-4 ring-os-dark relative z-10" />
          <motion.div
            animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
            className="absolute inset-0 rounded-full bg-os-accent"
          />
        </motion.div>
      </div>

      <GlowCard
        as="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-6 cursor-pointer group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="font-mono text-xs text-os-accent/70 mb-1">
              {item.period}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-zinc-100 mb-1 group-hover:text-os-accent transition-colors">
              {item.company}
            </h3>
            <p className="text-sm text-zinc-400">{item.role}</p>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="mt-1 text-zinc-600"
          >
            <ChevronDown size={18} />
          </motion.div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
                    {item.stack.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="px-2 py-0.5 rounded text-xs font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.04]"
                      >
                        {tech}
                      </motion.span>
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
      </GlowCard>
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
          <TimelineNode
            key={item.id}
            item={item}
            index={index}
            isLast={index === timeline.length - 1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
