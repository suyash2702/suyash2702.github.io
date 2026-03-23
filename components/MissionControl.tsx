"use client";

import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
} from "@/components/SectionWrapper";
import { missionControl } from "@/data/portfolio";
import GlowCard from "@/components/GlowCard";

const panelVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function Panel({
  label,
  statusText,
  children,
  index,
  span,
}: {
  label: string;
  statusText?: string;
  children: React.ReactNode;
  index: number;
  span?: boolean;
}) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={panelVariants}
      className={span ? "sm:col-span-2" : ""}
    >
      <GlowCard className="p-6 h-full">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-os-accent/60" />
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
              {label}
            </span>
          </div>
          {statusText && (
            <span className="font-mono text-[9px] uppercase tracking-wider text-os-accent/30">
              {statusText}
            </span>
          )}
        </div>
        <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
          {children}
        </p>

        {/* Subtle data stream at bottom */}
        <div className="mt-4 flex items-center gap-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.1 }}
              whileInView={{ opacity: [0.1, 0.4, 0.1] }}
              viewport={{ once: true }}
              transition={{
                duration: 2,
                delay: index * 0.15 + i * 0.08,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-[2px] flex-1 rounded-full bg-os-accent/20"
            />
          ))}
        </div>
      </GlowCard>
    </motion.div>
  );
}

export default function MissionControl() {
  return (
    <SectionWrapper id="mission">
      <SectionLabel>Mission Control</SectionLabel>
      <SectionTitle>Operating State</SectionTitle>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Panel label="Identity" statusText="active" index={0}>
          {missionControl.identity}
        </Panel>
        <Panel label="What I Build" statusText="running" index={1}>
          {missionControl.whatIBuild}
        </Panel>
        <Panel label="Problems I Chase" statusText="monitoring" index={2}>
          {missionControl.problems}
        </Panel>
        <Panel label="Current Focus" statusText="priority" index={3}>
          {missionControl.focus}
        </Panel>
        <Panel label="The Story" statusText="core_dump" index={4} span>
          {missionControl.narrative}
        </Panel>
      </div>
    </SectionWrapper>
  );
}
