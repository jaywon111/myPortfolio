"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import { readReturnState } from "@/lib/returnState";

export default function WorkGrid() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const rafRef = useRef<number | null>(null);

  const scrollToIndex = useCallback((i: number, behavior: ScrollBehavior = "smooth") => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, i));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior });
    setIndex(clamped);
  }, []);

  // Restore carousel position when returning via Back to work.
  useEffect(() => {
    const state = readReturnState();
    if (state?.path === "/" && state.carouselIndex > 0) {
      const t = window.setTimeout(
        () => scrollToIndex(state.carouselIndex, "instant" as ScrollBehavior),
        60
      );
      return () => window.clearTimeout(t);
    }
  }, [scrollToIndex]);

  const onScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = scrollerRef.current;
      if (!el) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(el.children).forEach((child, i) => {
        const c = child as HTMLElement;
        const dist = Math.abs(c.offsetLeft - el.offsetLeft + c.clientWidth / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setIndex((prev) => (prev === best ? prev : best));
    });
  };

  return (
    <section id="work" className="py-24 md:py-32 bg-paper/55 text-ink overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-ink-faint flex items-center gap-4 mb-5">
              Selected Work
              <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
            </p>
            <h2 className="font-syne text-4xl md:text-6xl font-bold tracking-tight">
              Things I&apos;ve{" "}
              <span className="font-serif italic font-normal">built.</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-ink/30 text-xs tracking-[0.18em] uppercase font-medium hover:bg-ink hover:text-paper transition-colors"
          >
            See all work <ArrowUpRight size={15} />
          </Link>
        </motion.div>

        <div
          ref={scrollerRef}
          onScroll={onScroll}
          aria-label="Projects carousel"
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 md:-mx-12 md:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ overscrollBehaviorX: "contain", WebkitOverflowScrolling: "touch" }}
        >
          {projects.map((project, i) => (
            <div
              key={project.slug}
              className="snap-start flex-none w-[86%] sm:w-[68%] lg:w-[47%] h-auto"
            >
              <ProjectCard project={project} index={i} sourcePath="/" carouselIndex={i} />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose project">
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={index === i}
                aria-label={`Show ${project.title}`}
                onClick={() => scrollToIndex(i)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    index === i ? "w-8 bg-burnt" : "w-2 bg-ink/25"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous project"
              disabled={index === 0}
              onClick={() => scrollToIndex(index - 1)}
              className="w-12 h-12 rounded-full border border-ink/25 flex items-center justify-center hover:bg-ink hover:text-paper transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ArrowLeft size={17} />
            </button>
            <button
              type="button"
              aria-label="Next project"
              disabled={index === projects.length - 1}
              onClick={() => scrollToIndex(index + 1)}
              className="w-12 h-12 rounded-full border border-ink/25 flex items-center justify-center hover:bg-ink hover:text-paper transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
