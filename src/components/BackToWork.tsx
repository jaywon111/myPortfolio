"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { markRestorePending, readReturnState } from "@/lib/returnState";

export default function BackToWork() {
  const router = useRouter();

  const goBack = () => {
    const state = readReturnState();
    if (state) {
      markRestorePending();
      router.push(state.path);
    } else {
      // Direct visit / shared link: sensible fallback.
      router.push("/#work");
    }
  };

  return (
    <button
      type="button"
      onClick={goBack}
      className="inline-flex items-center gap-2 min-h-[44px] text-sm text-ink-soft hover:text-burnt-deep transition-colors mb-14"
    >
      <ArrowLeft size={16} /> Back to work
    </button>
  );
}
