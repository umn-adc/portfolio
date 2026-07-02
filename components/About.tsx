import { about } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <SectionHeading eyebrow="About" title="Who I am" />
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal>
          <div className="space-y-4 leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/40">
                <p className="font-heading text-2xl font-bold text-gradient sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
