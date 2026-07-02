"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Cpu, ExternalLink, Gamepad2, Github, NotebookPen, Sparkles, Video } from "lucide-react";
import { projects, site, type Project } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = {
  video: Video,
  notebook: NotebookPen,
  chart: BarChart3,
  sparkles: Sparkles,
  gamepad: Gamepad2,
  cpu: Cpu,
};

function Cover({ project }: { project: Project }) {
  const Icon = icons[project.icon];
  const [c1, c2] = project.gradient;

  if (project.image) {
    return (
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(120% 140% at 10% 0%, ${c1}33 0%, transparent 55%),
                     radial-gradient(120% 140% at 95% 100%, ${c2}33 0%, transparent 55%),
                     var(--color-surface)`,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #664930 1px, transparent 1px), linear-gradient(to bottom, #664930 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        className="rounded-2xl p-4 transition-transform duration-500 group-hover:scale-110"
        style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      >
        <Icon size={34} className="text-white" strokeWidth={1.8} />
      </div>
      {project.inProgress ? (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-accent-2/40 bg-accent-2/15 px-3 py-1 text-[11px] font-semibold text-bright">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-2" aria-hidden />
          In progress
        </span>
      ) : project.featured ? (
        <span className="absolute right-3 top-3 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 text-[11px] font-semibold text-bright">
          Featured
        </span>
      ) : null}
    </div>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="scroll-mt-24 border-y border-line bg-surface/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Selected work across systems programming, ML systems, mobile, and data — more on GitHub."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={Math.min(i * 0.08, 0.3)} className="h-full">
              <motion.article
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10"
              >
                <Cover project={project} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-semibold text-bright">
                      {project.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-3 pt-1">
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="text-body transition-colors hover:text-accent-2"
                        >
                          <Github size={18} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="text-body transition-colors hover:text-accent-2"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mb-4 flex-1 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-accent-2"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-2 transition-colors hover:text-bright"
          >
            See more on GitHub <ExternalLink size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
