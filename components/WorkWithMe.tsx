"use client";

import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "@/components/SectionWrapper";
import { services, siteConfig } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export default function WorkWithMe() {
  return (
    <SectionWrapper id="work" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(16,185,129,0.04)_0%,_transparent_50%)]" />

      <div className="relative">
        <SectionLabel>Engage</SectionLabel>
        <SectionTitle>Work With Me</SectionTitle>
        <SectionDescription>
          I work with startups, founders, and ambitious teams who need senior
          engineering depth and startup-speed execution.
        </SectionDescription>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="os-panel os-panel-hover rounded-xl p-6 flex flex-col"
            >
              <h3 className="text-base font-semibold text-zinc-100 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
                {service.description}
              </p>
              <div className="pt-3 border-t border-white/[0.04]">
                <span className="text-xs text-zinc-600">
                  <span className="text-os-accent/50">Best fit:</span>{" "}
                  {service.fit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="os-panel glow-accent rounded-2xl p-8 md:p-12 inline-block max-w-xl">
            <h3 className="text-2xl md:text-3xl font-semibold text-zinc-100 mb-3">
              Ready to build?
            </h3>
            <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
              Whether it&apos;s a founding role, a consulting engagement, or a
              product that needs to ship — let&apos;s talk.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-os-accent/10 border border-os-accent/20 text-os-accent hover:bg-os-accent/15 hover:border-os-accent/30 transition-all duration-300 text-sm font-medium"
              >
                Get in Touch
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.15] transition-all duration-300 text-sm"
              >
                LinkedIn
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
