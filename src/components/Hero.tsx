"use client";
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const [year, setYear] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { y: "110%" },
    animate: { y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative bg-paper text-ink pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      {/* Original hero background video, kept and blended under a cream wash */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <video
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/85 to-paper/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-paper/70" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 grid gap-14 lg:grid-cols-[1.45fr,0.75fr] lg:gap-16 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-ink-faint flex items-center gap-4">
            Portfolio {year ?? ""}
            <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
          </p>
          <h1 className="font-syne font-extrabold tracking-tight leading-[0.98] text-[clamp(2.9rem,11vw,6.2rem)] mt-6 mb-7">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" {...rise(0)}>
                Welcome to
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" {...rise(0.12)}>
                my{" "}
                <span className="font-serif italic font-normal text-burnt-deep text-[1.06em]">
                  portfolio.
                </span>
              </motion.span>
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-ink-soft leading-snug max-w-xl mb-10">
            <span className="text-ink font-semibold">Jay.</span> Fullstack
            Developer building clean, performant digital products.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <MagneticButton
              href="#work"
              className="inline-flex items-center min-h-[52px] px-8 py-4 bg-ink text-paper rounded-full hover:bg-burnt-deep transition-colors text-xs tracking-[0.22em] uppercase font-medium"
            >
              View Work
            </MagneticButton>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-ink-faint">
              Nigeria · working worldwide
            </span>
          </div>

          <div className="mt-14 flex items-center gap-3 text-ink-faint">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
              Scroll
            </span>
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="text-burnt-deep"
            >
              <ArrowDown size={14} />
            </motion.span>
          </div>
        </div>

        {/* His real profile picture, printed-photo treatment. No redrawn dove. */}
        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2.2 }}
          whileHover={reduceMotion ? undefined : { rotate: 0, y: -4 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="justify-self-start lg:justify-self-end w-[min(72vw,300px)] lg:w-full lg:max-w-[340px] bg-card p-2.5 pb-0 border border-ink/15 shadow-[0_18px_40px_rgba(26,24,19,0.16)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pfp.svg"
            alt="Jay's profile picture: a suited figure with white doves, one in flight across the face"
            width={400}
            height={400}
            className="w-full h-auto aspect-square object-cover"
          />
          <figcaption className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-soft py-3 px-1 flex items-center justify-between gap-4">
            <span>Jay</span>
            <a
              href="https://x.com/jay1isagod"
              target="_blank"
              rel="noopener noreferrer"
              className="text-burnt-deep hover:text-burnt transition-colors"
            >
              @jay1isagod
            </a>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
