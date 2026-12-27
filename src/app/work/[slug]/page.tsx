import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { ArrowUpRight, Github } from "lucide-react";
import BackToWork from "@/components/BackToWork";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <main className="min-h-screen bg-paper text-ink px-6 md:px-12 py-28 md:py-32">
      <div className="max-w-4xl mx-auto">
        <BackToWork />

        <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-faint mb-5 flex items-center gap-4">
          <span style={{ color: project.accentInk }}>{project.year}</span>
          <span
            aria-hidden="true"
            className="inline-block h-px w-11"
            style={{ backgroundColor: project.accent }}
          />
          {project.role}
        </p>
        <h1 className="font-syne text-5xl md:text-7xl font-bold tracking-tight mb-6">
          {project.title}
        </h1>
        <p className="text-xl text-ink-soft leading-relaxed mb-12 max-w-2xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-14">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 border rounded-full"
              style={{ borderColor: project.accent, color: project.accentInk }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-24">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[52px] px-7 py-3.5 bg-ink text-paper rounded-full hover:bg-burnt-deep transition-colors text-xs tracking-[0.2em] uppercase font-medium"
          >
            Visit live site <ArrowUpRight size={16} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[52px] px-7 py-3.5 border border-ink/30 rounded-full hover:bg-ink hover:text-paper transition-colors text-xs tracking-[0.2em] uppercase font-medium"
          >
            <Github size={16} /> GitHub repo
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 border-t border-ink/15 pt-16">
          <div>
            <h2 className="font-syne text-xl font-bold mb-4">
              The <span className="font-serif italic font-normal">Problem</span>
            </h2>
            <p className="text-ink-soft leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <h2 className="font-syne text-xl font-bold mb-4">
              The <span className="font-serif italic font-normal">Solution</span>
            </h2>
            <p className="text-ink-soft leading-relaxed">{project.solution}</p>
          </div>
          <div>
            <h2 className="font-syne text-xl font-bold mb-4">
              The <span className="font-serif italic font-normal">Result</span>
            </h2>
            <p className="text-ink-soft leading-relaxed">{project.result}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
