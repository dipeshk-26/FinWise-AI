import { ArrowLeft, Sparkles, Target, ShieldCheck, Languages, BookOpen, Lock } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Disclaimer } from "@/components/Disclaimer";
import { categories } from "@/data/finance";

export function AboutPage({ onBack }: { onBack: () => void }) {
  const features = [
    { icon: BookOpen, title: "Educational First", desc: "Clear, beginner-friendly explanations of financial concepts with real-world examples." },
    { icon: Languages, title: "English & Hindi", desc: "Ask your question in either language and get a response in the same language." },
    { icon: ShieldCheck, title: "Honest & Safe", desc: "No guarantees on returns, no invented prices, and we never ask for sensitive data." },
    { icon: Target, title: "Wide Coverage", desc: "Banking, loans, tax, insurance, stocks, IPOs, mutual funds, crypto, and more." },
    { icon: Lock, title: "Private Chats", desc: "Your conversations are tied to your account and protected by row-level security." },
    { icon: Sparkles, title: "Powered by Gemini", desc: "Responses come from Google's Gemini model through a secure backend proxy." },
  ];

  return (
    <div className="min-h-screen bg-aurora">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-fade-up">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-white/55 hover:text-white mb-6">
          <ArrowLeft size={16} /> Back to chat
        </button>

        <div className="mb-8">
          <Logo size="md" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">About FinWise AI</h1>
        <p className="mt-2 text-brand-300/80">Understand Finance. Make Smarter Decisions.</p>

        <p className="mt-5 text-white/70 leading-relaxed">
          FinWise AI is a financial education chatbot built to help anyone understand the world of
          finance — from how a bank account works to what a mutual fund SIP is, from income tax and
          GST basics to how the stock market and blockchain function. It is designed for learners,
          students, and anyone who wants to feel more confident about money.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="rounded-xl border border-white/10 bg-ink-900/60 p-4">
                <div className="h-10 w-10 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-brand-300" />
                </div>
                <h3 className="font-display font-semibold text-white text-sm">{f.title}</h3>
                <p className="text-sm text-white/55 mt-1">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <h2 className="font-display text-lg font-semibold text-white mt-10 mb-3">Topics covered</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c.id} className="rounded-full border border-white/10 bg-ink-900/60 px-3 py-1.5 text-xs text-white/70">
              {c.title}
            </span>
          ))}
        </div>

        <div className="mt-10">
          <Disclaimer />
        </div>
      </div>
    </div>
  );
}
