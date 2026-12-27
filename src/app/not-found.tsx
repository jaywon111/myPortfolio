import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper text-ink flex flex-col items-center justify-center px-6">
      <p className="font-syne text-8xl md:text-[12rem] font-extrabold leading-none mb-4">
        404<span className="text-burnt">.</span>
      </p>
      <p className="text-ink-soft mb-8 text-center">
        This page doesn&apos;t exist. It may have been moved, removed, or never
        existed.
      </p>
      <Link
        href="/"
        className="inline-flex items-center min-h-[52px] px-8 py-3 bg-ink text-paper rounded-full text-xs tracking-[0.22em] uppercase font-medium hover:bg-burnt-deep transition-colors"
      >
        Go back home
      </Link>
    </main>
  );
}
