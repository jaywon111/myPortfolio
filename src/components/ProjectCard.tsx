"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import TiltCard from "./TiltCard";
import { saveReturnState } from "@/lib/returnState";
import type { projects } from "@/lib/projects";

type Project = (typeof projects)[number];

export default function ProjectCard({
  project,
  index,
  sourcePath,
  carouselIndex,
}: {
  project: Project;
  index: number;
  sourcePath: string;
  carouselIndex?: number;
}) {
  const remember = () =>
    saveReturnState({
      path: sourcePath,
      scrollY: window.scrollY,
      carouselIndex: carouselIndex ?? index,
      slug: project.slug,
    });

  return (
    <TiltCard className="h-full">
      <article
        className="group relative flex flex-col h-full overflow-hidden p-8 md:p-10 bg-card border border-ink/15 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(26,24,19,0.14)] hover:border-ink/30"
        style={{ ["--accent" as string]: project.accent }}
      >
        <Link
          href={`/work/${project.slug}`}
          onClick={remember}
          aria-label={`Open ${project.title} case study`}
          className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt focus-visible:ring-offset-2"
        />
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[5px] pointer-events-none"
          style={{ backgroundColor: project.accent }}
        />
        <div className="relative z-10 pointer-events-none -mx-8 -mt-8 md:-mx-10 md:-mt-10 mb-7 overflow-hidden aspect-[16/10] bg-ink/5">
          <Image
            src={project.image}
            alt={`${project.title} homepage`}
            fill
            sizes="(max-width: 640px) 86vw, (max-width: 1024px) 68vw, 47vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="relative z-10 pointer-events-none flex items-start justify-between gap-4 mb-8">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-faint leading-loose">
            <span style={{ color: project.accentInk }}>{project.year}</span>
            <br />
            {project.role}
          </p>
          <span className="flex-none w-11 h-11 rounded-full border border-ink/15 flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[#fff7ec] group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <h3 className="relative z-10 pointer-events-none font-syne text-3xl font-bold mb-3 tracking-tight group-hover:translate-x-1 transition-transform">
          {project.title}
        </h3>
        <p className="relative z-10 pointer-events-none text-ink-soft leading-relaxed mb-8">
          {project.description}
        </p>
        <div className="relative z-10 mt-auto">
          <div className="flex flex-wrap gap-2 pointer-events-none mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 border rounded-full"
                style={{ borderColor: project.accent, color: project.accentInk }}
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="relative z-20 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-ink/25 font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-ink hover:text-paper transition-colors"
          >
            <Github size={15} /> GitHub repo
          </a>
        </div>
      </article>
    </TiltCard>
  );
}
