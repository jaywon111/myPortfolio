"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import TiltCard from "./TiltCard";

export default function WorkGrid() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-12 bg-paper/55 text-ink">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-ink-faint flex items-center gap-4 mb-5">
            Selected Work
            <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
          </p>
          <h2 className="font-syne text-4xl md:text-6xl font-bold tracking-tight">
            Things I&apos;ve{" "}
            <span className="font-serif italic font-normal">built.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <TiltCard className="h-full">
                <Link
                  href={`/work/${project.slug}`}
                  className="group relative flex flex-col h-full overflow-hidden p-8 md:p-10 bg-card border border-ink/15 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(26,24,19,0.14)] hover:border-ink/30"
                  style={{ ["--accent" as string]: project.accent }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[5px]"
                    style={{ backgroundColor: project.accent }}
                  />
                  <div className="flex items-start justify-between gap-4 mb-8">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-faint leading-loose">
                      <span style={{ color: project.accentInk }}>
                        {project.year}
                      </span>
                      <br />
                      {project.role}
                    </p>
                    <span
                      className="flex-none w-11 h-11 rounded-full border border-ink/15 flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[#fff7ec] group-hover:rotate-45"
                    >
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <h3 className="font-syne text-3xl font-bold mb-3 tracking-tight group-hover:translate-x-1 transition-transform">
                    {project.title}
                  </h3>
                  <p className="text-ink-soft leading-relaxed mb-8">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 border rounded-full"
                        style={{
                          borderColor: project.accent,
                          color: project.accentInk,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
