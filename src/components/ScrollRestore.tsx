"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { consumeRestorePending, readReturnState } from "@/lib/returnState";

/** Restores exact scroll position only when arriving via Back to work. */
export default function ScrollRestore() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!consumeRestorePending()) return;
    const state = readReturnState();
    if (!state || state.path !== pathname) return;

    let cancelled = false;
    const restore = () => {
      if (!cancelled) window.scrollTo({ top: state.scrollY, behavior: "instant" as ScrollBehavior });
    };
    // Two frames + a short settle pass: fonts/video/carousel snap can
    // shift layout after first paint, which used to dump users at top.
    const raf = requestAnimationFrame(() => requestAnimationFrame(restore));
    const t1 = window.setTimeout(restore, 80);
    const t2 = window.setTimeout(restore, 250);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return null;
}
