"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function ThankYou() {
  return (
    <main className="min-h-screen bg-paper text-ink flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <div className="flex justify-center mb-6">
          <CheckCircle size={64} className="text-burnt-deep" />
        </div>
        <h1 className="font-syne text-4xl font-bold tracking-tight mb-4">
          Message{" "}
          <span className="font-serif italic font-normal">Received</span>
        </h1>
        <p className="text-ink-soft mb-8">
          Thanks for reaching out. I&apos;ll get back to you as soon as I can.
        </p>
        <Link
          href="/"
          className="inline-flex items-center min-h-[52px] px-8 py-3 bg-ink text-paper rounded-full text-xs tracking-[0.22em] uppercase font-medium hover:bg-burnt-deep transition-colors"
        >
          Back to Home
        </Link>
      </motion.div>
    </main>
  );
}
