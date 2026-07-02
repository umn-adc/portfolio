import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        description="Internships, teaching, and engineering roles across medical devices, ed-tech, and campus software."
      />
      <div className="relative ml-3 border-l border-line pl-8 sm:ml-6">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.role}`} delay={Math.min(i * 0.06, 0.25)}>
            <article className="relative pb-12 last:pb-0">
              {/* Timeline dot */}
              <span
                className={`absolute -left-[38.5px] top-1.5 h-4 w-4 rounded-full border-2 sm:-left-[38.5px] ${
                  job.current
                    ? "border-accent bg-peach shadow-[0_0_12px_rgba(102,73,48,0.45)]"
                    : "border-line bg-surface"
                }`}
                aria-hidden
              />
              <div className="rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-bright">
                      {job.role}
                    </h3>
                    <p className="text-sm text-accent-2">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      job.current
                        ? "border border-accent/40 bg-accent/15 text-bright"
                        : "border border-line bg-surface text-body"
                    }`}
                  >
                    {job.period}
                  </span>
                </div>
                <ul className="mb-4 space-y-2 text-sm leading-relaxed">
                  {job.bullets.map((b) => (
                    <li key={b.slice(0, 32)} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-accent-2"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
