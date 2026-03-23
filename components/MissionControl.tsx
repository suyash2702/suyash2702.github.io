"use client";

import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
} from "@/components/SectionWrapper";
import { missionControl } from "@/data/portfolio";

const panelVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Panel({
  label,
  children,
  index,
  span,
}: {
  label: string;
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
      className={`os-panel os-panel-hover rounded-xl p-6 ${
        span ? "sm:col-span-2" : ""
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1.5 h-1.5 rounded-full bg-os-accent/60" />
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
          {label}
        </span>
      </div>
      <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
        {children}
      </p>
    </motion.div>
  );
}

export default function MissionControl() {
  return (
    <SectionWrapper id="mission">
      <SectionLabel>Mission Control</SectionLabel>
      <SectionTitle>Operating State</SectionTitle>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Panel label="Identity" index={0}>
          {missionControl.identity}
        </Panel>
        <Panel label="What I Build" index={1}>
          {missionControl.whatIBuild}
        </Panel>
        <Panel label="Problems I Chase" index={2}>
          {missionControl.problems}
        </Panel>
        <Panel label="Current Focus" index={3}>
          {missionControl.focus}
        </Panel>
        <Panel label="The Story" index={4} span>
          {missionControl.narrative}
        </Panel>
      </div>
    </SectionWrapper>
  );
}
