"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 md:px-12 bg-paper/55 text-ink border-t border-ink/15 relative"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr,1.4fr] gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-ink-faint flex items-center gap-4 mb-5">
            About
            <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
          </p>
          <h2 className="font-syne text-4xl md:text-6xl font-bold leading-[1.04] tracking-tight">
            Building things that feel{" "}
            <span className="font-serif italic font-normal">effortless.</span>
          </h2>
        </motion.div>

        <div className="space-y-6 text-ink-soft text-lg leading-relaxed max-w-2xl">
          {[
            "I'm Jay, a fullstack developer focused on building clean, performant digital products. I work across the stack, from crafting intuitive interfaces to designing robust backends.",
            "My approach is simple. Understand the problem deeply, then build the simplest solution that works. I care about the details that make software feel effortless.",
            "Whether it's a marketing site, a dashboard, or a full product, I bring the same obsession with speed, clarity, and craft.",
          ].map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className={i === 0 ? "text-ink" : undefined}
            >
              {line}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="pt-2"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 min-h-[44px] text-ink font-medium border-b-2 border-burnt pb-0.5 hover:text-burnt-deep transition-colors"
            >
              See my work <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
