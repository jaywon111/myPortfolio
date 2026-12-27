import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import ScrollRestore from "@/components/ScrollRestore";

export const metadata: Metadata = {
  title: "All Work | Jay",
  description: "All projects by Jay, fullstack developer.",
};

export default function AllWorkPage() {
  return (
    <main className="min-h-screen bg-paper text-ink px-6 md:px-12 py-16 md:py-24">
      <ScrollRestore />
      <div className="max-w-6xl mx-auto">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm text-ink-soft hover:text-burnt-deep transition-colors mb-12"
        >
          <ArrowLeft size={16} /> Back home
        </Link>
        <p className="font-mono text-xs tracking-[0.24em] uppercase text-ink-faint flex items-center gap-4 mb-5">
          All Work
          <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
        </p>
        <h1 className="font-syne text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Everything I&apos;ve{" "}
          <span className="font-serif italic font-normal">built.</span>
        </h1>
        <p className="text-lg text-ink-soft max-w-2xl leading-relaxed mb-14">
          Every project in one place. Open a case study, visit the live site,
          or read the code on GitHub.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              sourcePath="/work"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
