import { skills } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-line bg-surface/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="From systems programming in C++ to cloud services on Azure — the tools I use to ship reliable software."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40">
                <h3 className="mb-4 font-heading text-lg font-semibold text-bright">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-body transition-colors hover:border-accent-2/50 hover:text-accent-2"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
