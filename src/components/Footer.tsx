"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-9 px-6 md:px-12 bg-paper">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-2 font-mono text-[11px] text-ink-faint tracking-[0.18em] uppercase">
        <p>© <span className="inline-block min-w-[4ch]">{year ?? ""}</span> Jay</p>
        <div className="flex">
          <a
            href="https://github.com/jaywon111"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-burnt-deep transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://x.com/jay1isagod"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-burnt-deep transition-colors"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
