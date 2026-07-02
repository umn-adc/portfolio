import { Award } from "lucide-react";
import { leadership } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Leadership() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading eyebrow="Beyond the code" title="Leadership & development" />
      <div className="grid gap-6 md:grid-cols-2">
        {leadership.map((item, i) => (
          <Reveal key={item.org} delay={i * 0.1}>
            <div className="flex h-full gap-4 rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40">
              <div className="h-fit rounded-xl bg-gradient-to-br from-accent to-accent-2 p-2.5">
                <Award size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-bright">
                  {item.title} · {item.org}
                </h3>
                <p className="mb-2 text-xs text-accent-2">{item.period}</p>
                <p className="text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
