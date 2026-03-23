"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/portfolio";

export default function CredibilityStrip() {
  return (
    <section className="relative px-6 md:px-12 lg:px-20 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="os-panel os-panel-hover rounded-xl p-6"
            >
              <div className="text-3xl font-bold text-os-accent mb-1 font-mono">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-zinc-200 mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-zinc-600">{stat.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
