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
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onSelect}
      className="w-full text-left os-panel os-panel-hover rounded-xl p-6 group cursor-pointer"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-os-accent/60 mb-2">
            {build.subtitle}
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-zinc-100 mb-2 group-hover:text-os-accent transition-colors">
            {build.title}
          </h3>
          <p className="text-sm text-zinc-500 line-clamp-2">{build.problem}</p>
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
        <ChevronRight
          size={18}
          className="text-zinc-700 group-hover:text-os-accent group-hover:translate-x-0.5 transition-all mt-1 shrink-0"
        />
      </div>
    </motion.button>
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
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto os-panel rounded-2xl border border-white/[0.08]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4 bg-os-surface/90 backdrop-blur-xl border-b border-white/[0.04]">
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
          <DetailBlock label="The Problem">{build.problem}</DetailBlock>
          <DetailBlock label="My Role">{build.role}</DetailBlock>
          <DetailBlock label="Architecture & Systems Thinking">
            {build.architecture}
          </DetailBlock>
          <DetailBlock label="Outcome & Impact">{build.outcome}</DetailBlock>
          <DetailBlock label="Why It Was Hard">
            {build.difficulty}
          </DetailBlock>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600 block mb-3">
              Key Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {build.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-md text-xs font-mono text-zinc-300 bg-white/[0.03] border border-white/[0.06]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function DetailBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600 block mb-2">
        {label}
      </span>
      <p className="text-sm text-zinc-300 leading-relaxed">{children}</p>
    </div>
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
