"use client";

import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "@/components/SectionWrapper";
import { systems } from "@/data/portfolio";
import { Server, Brain, Package, Cog, Shield, Rocket } from "lucide-react";
import GlowCard from "@/components/GlowCard";

const iconMap: Record<string, React.ReactNode> = {
  server: <Server size={20} />,
  brain: <Brain size={20} />,
  package: <Package size={20} />,
  cog: <Cog size={20} />,
  shield: <Shield size={20} />,
  rocket: <Rocket size={20} />,
};

export default function SystemsIThinkIn() {
  return (
    <SectionWrapper id="systems" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.03)_0%,_transparent_60%)]" />

      <div className="relative">
        <SectionLabel>Systems I Think In</SectionLabel>
        <SectionTitle>Mental Models</SectionTitle>
        <SectionDescription>
          Not a skills list. These are the frameworks I use to break down
          problems and build solutions.
        </SectionDescription>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {systems.map((system, index) => (
            <motion.div
              key={system.title}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <GlowCard className="p-6 group h-full">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-2 rounded-lg bg-os-accent/5 border border-os-accent/10 text-os-accent/70 group-hover:bg-os-accent/10 group-hover:text-os-accent transition-all"
                  >
                    {iconMap[system.icon]}
                  </motion.div>
                  <h3 className="text-base font-semibold text-zinc-200">
                    {system.title}
                  </h3>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {system.description}
                </p>

                <ul className="space-y-2">
                  {system.approaches.map((approach, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.1 + i * 0.06 + 0.3,
                        duration: 0.4,
                      }}
                      className="flex items-start gap-2 text-xs"
                    >
                      <span className="text-os-accent/40 mt-0.5 shrink-0">
                        ▸
                      </span>
                      <span className="text-zinc-500">{approach}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* System load indicator */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 h-[2px] bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{
                        width: `${60 + index * 7}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: index * 0.12 + 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full bg-os-accent/30 rounded-full"
                    />
                  </div>
                  <span className="font-mono text-[9px] text-zinc-700">
                    {60 + index * 7}%
                  </span>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
