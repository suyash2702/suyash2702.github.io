"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "@/components/SectionWrapper";
import { builds } from "@/data/portfolio";
import { ChevronRight, X } from "lucide-react";
import GlowCard from "@/components/GlowCard";

function BuildCard({
  build,
  index,
  onSelect,
}: {
  build: (typeof builds)[0];
  index: number;
  onSelect: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <GlowCard
        as="button"
        onClick={onSelect}
        className="w-full text-left p-6 group cursor-pointer h-full"
      >
        {/* Build index */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[10px] text-zinc-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-os-accent/60">
                {build.subtitle}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-zinc-100 mb-2 group-hover:text-os-accent transition-colors duration-300">
              {build.title}
            </h3>
            <p className="text-sm text-zinc-500 line-clamp-2">
              {build.problem}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {build.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-500 bg-white/[0.02] border border-white/[0.04]"
                >
                  {t}
                </span>
              ))}
              {build.tech.length > 4 && (
                <span className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-600">
                  +{build.tech.length - 4}
                </span>
              )}
            </div>
          </div>
          <motion.div
            whileHover={{ x: 3 }}
            className="mt-1 shrink-0"
          >
            <ChevronRight
              size={18}
              className="text-zinc-700 group-hover:text-os-accent transition-all"
            />
          </motion.div>
        </div>
      </GlowCard>
    </motion.div>
  );
}

function BuildDetail({
  build,
  onClose,
}: {
  build: (typeof builds)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto os-panel rounded-2xl border border-white/[0.08] glow-accent"
      >
        {/* Scanline inside modal */}
        <div className="scanline" style={{ animationDuration: "4s" }} />

        <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4 bg-os-surface/95 backdrop-blur-xl border-b border-white/[0.04]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-os-accent/60 mb-1">
              {build.subtitle}
            </div>
            <h3 className="text-xl font-semibold text-zinc-100">
              {build.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04] transition-all"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {[
            { label: "The Problem", content: build.problem },
            { label: "My Role", content: build.role },
            {
              label: "Architecture & Systems Thinking",
              content: build.architecture,
            },
            { label: "Outcome & Impact", content: build.outcome },
            { label: "Why It Was Hard", content: build.difficulty },
          ].map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.2 }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600 block mb-2">
                {block.label}
              </span>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {block.content}
              </p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600 block mb-3">
              Key Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {build.tech.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.04 }}
                  className="px-3 py-1 rounded-md text-xs font-mono text-zinc-300 bg-white/[0.03] border border-white/[0.06]"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FeaturedBuilds() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedBuild = builds.find((b) => b.id === selected);

  return (
    <SectionWrapper id="builds">
      <SectionLabel>Featured Builds</SectionLabel>
      <SectionTitle>What I&apos;ve Shipped</SectionTitle>
      <SectionDescription>
        Production systems, AI products, and founding-stage infrastructure.
        Click any card for the full story.
      </SectionDescription>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        {builds.map((build, index) => (
          <BuildCard
            key={build.id}
            build={build}
            index={index}
            onSelect={() => setSelected(build.id)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedBuild && (
          <BuildDetail
            build={selectedBuild}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
