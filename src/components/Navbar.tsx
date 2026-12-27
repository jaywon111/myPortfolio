"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let lastScrolled = lastY > 40;
    let lastHidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const nextScrolled = y > 40;
      const nextHidden = y > lastY && y > 200;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (nextHidden !== lastHidden) {
        lastHidden = nextHidden;
        setHidden(nextHidden);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#faq", label: "How I Work" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={false}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-paper/85 backdrop-blur-xl border-b border-ink/10"
          : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-4">
        <Link
          href="/"
          className="font-syne text-xl font-extrabold tracking-tight min-h-[44px] flex items-center"
        >
          Jay<span className="text-burnt">.</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm text-ink-soft">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-ink transition-colors min-h-[44px] flex items-center"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center min-h-[44px] text-sm font-medium px-5 py-2 border border-ink/35 rounded-full hover:bg-ink hover:text-paper transition-colors"
        >
          Let&apos;s Talk
        </a>
        <a
          href="#contact"
          className="md:hidden inline-flex items-center min-h-[44px] text-xs px-4 py-2 bg-ink text-paper font-medium rounded-full"
        >
          Contact
        </a>
      </div>
    </motion.nav>
  );
}
