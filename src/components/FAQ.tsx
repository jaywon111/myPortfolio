"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What does your tech stack look like?",
    a: "React, Next.js, TypeScript, Node.js, PostgreSQL, and Tailwind CSS. I also work with Three.js when a project calls for 3D on the web.",
  },
  {
    q: "Are you available for freelance work?",
    a: "Yes. I take on select freelance projects. Reach out with your idea and timeline and I'll let you know if it's a good fit.",
  },
  {
    q: "Are you open to full-time roles?",
    a: "Yes, particularly remote or hybrid roles where the work is interesting and the team cares about craft.",
  },
  {
    q: "Where are you based?",
    a: "Nigeria. I work with clients and teams globally and I'm comfortable across time zones.",
  },
  {
    q: "Do you design as well as develop?",
    a: "I do. I can take a project from wireframe to deployed product, or slot into an existing design system without friction.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24 md:py-32 px-6 md:px-12 bg-paper-deep/70 text-ink border-y border-ink/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-ink-faint flex items-center gap-4 mb-5">
            How I Work
            <span className="inline-block h-px w-11 bg-burnt" aria-hidden="true" />
          </p>
          <h2 className="font-syne text-4xl md:text-6xl font-bold tracking-tight">
            A few things worth knowing.
          </h2>
        </motion.div>

        <div className="divide-y divide-ink/15 border-y border-ink/15 max-w-4xl">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between gap-5 py-6 px-1 min-h-[56px] text-left group"
              >
                <span className="text-lg md:text-xl font-medium group-hover:text-burnt-deep transition-colors">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex-shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                    open === i
                      ? "bg-ink text-paper border-ink"
                      : "border-ink/30"
                  }`}
                >
                  <Plus size={16} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-7 px-1 text-ink-soft leading-relaxed pr-10 md:pr-16 max-w-2xl">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
