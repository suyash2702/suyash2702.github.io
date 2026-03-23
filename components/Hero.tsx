"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/portfolio";
import { ArrowDown, ExternalLink, Activity, Cpu, Wifi } from "lucide-react";

function useTypingEffect(text: string, speed = 40, delay = 1200) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          setDone(true);
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [text, speed, delay]);

  return { displayed, done };
}

function FloatingWidget({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute hidden lg:block ${className}`}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 5 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { displayed: headlineText, done: headlineDone } = useTypingEffect(
    siteConfig.headline,
    35,
    800
  );

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Radar sweep */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="radar-sweep w-[800px] h-[800px] opacity-[0.03]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, rgba(16,185,129,0.4) 10%, transparent 20%)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* Radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.07)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(16,185,129,0.04)_0%,_transparent_40%)]" />

      {/* Scanline */}
      <div className="scanline" />

      {/* Accent line at top */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-os-accent/40 to-transparent"
      />

      {/* Floating OS widgets */}
      <FloatingWidget className="top-24 left-8 md:left-16" delay={1.5}>
        <div className="os-panel rounded-lg px-3 py-2 flex items-center gap-2 border-pulse">
          <div className="status-dot" />
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
            System Online
          </span>
        </div>
      </FloatingWidget>

      <FloatingWidget className="top-36 right-8 md:right-16" delay={1.8}>
        <div className="os-panel rounded-lg px-3 py-2 flex items-center gap-2">
          <Cpu size={10} className="text-zinc-600" />
          <span className="font-mono text-[10px] text-zinc-600">
            v7.0 // prod
          </span>
        </div>
      </FloatingWidget>

      <FloatingWidget className="top-48 left-12 md:left-28" delay={2.2}>
        <div className="os-panel rounded-lg px-3 py-2 flex items-center gap-2">
          <Activity size={10} className="text-os-accent/50" />
          <span className="font-mono text-[10px] text-zinc-600">
            7y uptime
          </span>
        </div>
      </FloatingWidget>

      <FloatingWidget className="bottom-40 right-12 md:right-24" delay={2.5}>
        <div className="os-panel rounded-lg px-3 py-2 flex items-center gap-2">
          <Wifi size={10} className="text-os-accent/50" />
          <span className="font-mono text-[10px] text-zinc-600">
            accepting connections
          </span>
        </div>
      </FloatingWidget>

      <FloatingWidget className="bottom-52 left-16 md:left-32" delay={2.0}>
        <div className="os-panel rounded-lg px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            {[0.6, 0.8, 0.4, 1, 0.7, 0.5, 0.9, 0.3].map((h, i) => (
              <motion.div
                key={i}
                animate={{ scaleY: [h, h * 0.4, h] }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[3px] h-3 bg-os-accent/30 rounded-full origin-bottom"
              />
            ))}
          </div>
        </div>
      </FloatingWidget>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        {/* OS badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.06] bg-white/[0.02] mb-8"
        >
          <div className="status-dot" />
          <span className="font-mono text-xs text-zinc-400 tracking-wider">
            {siteConfig.brand}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="bg-gradient-to-b from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </motion.h1>

        {/* Typed headline */}
        <div className="h-[40px] md:h-[48px] lg:h-[56px] mb-4 flex items-center justify-center">
          <p className="text-xl md:text-2xl lg:text-3xl text-zinc-300 font-light max-w-3xl mx-auto leading-snug tracking-tight">
            {mounted ? headlineText : siteConfig.headline}
            {mounted && !headlineDone && (
              <span className="typing-cursor" />
            )}
          </p>
        </div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.8 }}
          className="text-base md:text-lg text-zinc-500 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {siteConfig.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 3.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#mission"
            className="group relative flex items-center gap-2 px-7 py-3.5 rounded-lg bg-os-accent/10 border border-os-accent/20 text-os-accent hover:bg-os-accent/15 hover:border-os-accent/30 transition-all duration-300 text-sm font-medium overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Enter the System
              <ArrowDown
                size={14}
                className="group-hover:translate-y-0.5 transition-transform"
              />
            </span>
          </a>
          <a
            href="#builds"
            className="group flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.15] transition-all duration-300 text-sm"
          >
            View Builds
            <ExternalLink
              size={13}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-os-dark to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/[0.1] flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-zinc-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
