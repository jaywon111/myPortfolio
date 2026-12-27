"use client";
import { motion, useReducedMotion } from "framer-motion";

const tech = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "Three.js",
  "PostgreSQL",
  "Supabase",
  "Framer Motion",
  "Vercel",
  "MongoDB",
  "Prisma",
];

export default function Capabilities() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="py-24 md:py-28 bg-night/[0.94] text-paper overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-14">
        <p className="font-mono text-xs tracking-[0.24em] uppercase text-paper/55 flex items-center gap-4 mb-5">
          Capabilities
          <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
        </p>
        <h2 className="font-syne text-4xl md:text-6xl font-bold tracking-tight">
          The toolkit.
        </h2>
        <p className="text-paper/60 mt-4 max-w-xl text-lg">
          The tools I reach for when building for the web.
        </p>
      </div>

      <div
        className="overflow-hidden py-5"
        aria-label={tech.join(", ")}
      >
        <div
          className={
            reduceMotion ? "" : "-rotate-[1.3deg] w-[106%] -ml-[3%]"
          }
        >
          <motion.div
            className={`flex w-max ${reduceMotion ? "flex-wrap" : ""}`}
            animate={reduceMotion ? { x: "0%" } : { x: ["0%", "-50%"] }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
          >
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1 || undefined}
                className={`flex items-center gap-10 pr-10 flex-none ${
                  reduceMotion ? "flex-wrap" : ""
                } ${reduceMotion && group === 1 ? "hidden" : ""}`}
              >
                {tech.map((item, i) => (
                  <span key={item} className="flex items-center gap-10">
                    <span
                      className={`font-syne font-bold whitespace-nowrap leading-none text-[clamp(2.4rem,7vw,4.4rem)] transition-colors duration-300 hover:text-burnt ${
                        i % 4 === 0 ? "text-paper/85" : "text-paper/15"
                      }`}
                    >
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full bg-burnt flex-none"
                    />
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
