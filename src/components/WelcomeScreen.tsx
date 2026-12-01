import { Sparkles } from "lucide-react";
import { categories, suggestedQuestions } from "@/data/finance";
import type { FinanceCategory } from "@/data/finance";

interface Props {
  language: "en" | "hi";
  onPickQuestion: (q: string) => void;
  onPickCategory: (c: FinanceCategory) => void;
}

export function WelcomeScreen({ language, onPickQuestion, onPickCategory }: Props) {
  const hi = language === "hi";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-up">
      <div className="text-center">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-brand-gradient shadow-glow glow-pulse mb-5">
          <Sparkles size={28} className="text-white" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          {hi ? "FinWise AI में आपका स्वागत है" : "Welcome to FinWise AI"}
        </h1>
        <p className="mt-3 text-white/55 max-w-xl mx-auto">
          {hi
            ? "वित्त को सरल भाषा में समझें। बैंकिंग, टैक्स, निवेश और बहुत कुछ — सीखें और स्मार्ट निर्णय लें।"
            : "Understand finance in simple language. Banking, taxes, investing, and more — learn and make smarter decisions."}
        </p>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
          {hi ? "विषय श्रेणियाँ" : "Browse Topics"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => onPickCategory(c)}
                className="group text-left rounded-xl border border-white/10 bg-ink-900/60 p-4 hover:border-brand-400/40 hover:bg-ink-850 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center group-hover:scale-105 transition">
                    <Icon size={18} className="text-brand-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-sm text-white truncate">
                      {hi ? c.titleHi : c.title}
                    </div>
                    <div className="text-xs text-white/45 mt-0.5 line-clamp-2">
                      {hi ? c.descriptionHi : c.description}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-9">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
          {hi ? "सुझाए गए प्रश्न" : "Try Asking"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => onPickQuestion(hi ? q.hi : q.en)}
              className="text-left rounded-xl border border-white/10 bg-ink-900/40 px-4 py-3 text-sm text-white/70 hover:text-white hover:border-brand-400/40 hover:bg-ink-850 transition"
            >
              {hi ? q.hi : q.en}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
