import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line py-24">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-peach/50 blur-[120px]"
      />
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <p className="mb-2 font-heading text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="font-heading text-3xl font-bold text-bright sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-4 max-w-lg leading-relaxed">
            I&apos;m open to any technical internships, new-grad roles, and
            interesting engineering conversations. My inbox is always open.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-transform hover:scale-[1.03]"
            >
              <Mail size={16} /> Say hello
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-bright transition-colors hover:border-accent/50"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-bright transition-colors hover:border-accent/50"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
