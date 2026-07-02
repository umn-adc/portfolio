"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { hero, site } from "@/lib/data";

/** Cycles through role strings with a typewriter effect. */
function useTypewriter(words: string[], typeMs = 70, holdMs = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? typeMs / 2 : typeMs;
    if (!deleting && text === word) delay = holdMs;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((v) => v + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typeMs, holdMs]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(hero.roles);
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background */}
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-peach/60 blur-[140px]"
      />
      <div
        aria-hidden
        className="absolute -right-40 top-40 h-[420px] w-[420px] rounded-full bg-stone/50 blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-36 md:grid-cols-[1.2fr_0.8fr] md:pb-32 md:pt-44">
        <div>
          {hero.badge && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-sm text-body"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {hero.badge}
            </motion.div>
          )}

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl font-bold leading-tight text-bright sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="text-gradient">{site.name}</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 font-heading text-xl font-medium text-bright sm:text-2xl"
            aria-label={hero.roles.join(", ")}
          >
            <span className="text-accent-2">{typed}</span>
            <span className="ml-0.5 animate-pulse text-accent">|</span>
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 max-w-xl leading-relaxed"
          >
            {hero.pitch}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-transform hover:scale-[1.03]"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-bright transition-colors hover:border-accent/50"
            >
              Get in Touch
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin size={14} className="text-accent" /> {site.location}
            </span>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-8 flex items-center gap-5"
          >
            {[
              { href: site.github, label: "GitHub", Icon: Github },
              { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-body transition-colors hover:text-accent-2"
              >
                <Icon size={21} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Portrait / monogram card with floating tech chips */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mx-auto hidden md:block"
        >
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent to-accent-2 opacity-60 blur-md" />
          <div className="relative flex h-72 w-72 items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface lg:h-80 lg:w-80">
            {site.photo ? (
              <Image
                src={site.photo}
                alt={site.name}
                fill
                sizes="320px"
                className="object-cover"
                priority
              />
            ) : (
              <span className="font-heading text-7xl font-bold text-gradient">
                {site.initials}
              </span>
            )}
          </div>
          {hero.floatingChips.map((chip, idx) => (
            <motion.span
              key={chip}
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute rounded-full border border-line bg-card px-3 py-1 font-heading text-xs font-semibold text-accent-2 shadow-md"
              style={{
                top: `${[4, 22, 78, 88, 46][idx % 5]}%`,
                left: `${[-8, 92, -12, 70, 98][idx % 5]}%`,
              }}
            >
              {chip}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
