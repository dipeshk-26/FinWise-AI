import { useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { Logo } from "@/components/Logo";
import { faqs } from "@/data/finance";

export function FaqPage({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-aurora">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-fade-up">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-white/55 hover:text-white mb-6">
          <ArrowLeft size={16} /> Back to chat
        </button>

        <div className="mb-8">
          <Logo size="md" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">Frequently Asked Questions</h1>
        <p className="mt-3 text-white/55">Everything you need to know about how FinWise AI works.</p>

        <div className="mt-8 space-y-2">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="rounded-xl border border-white/10 bg-ink-900/60 overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <span className="font-medium text-sm text-white">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-white/50 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-sm text-white/60 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
