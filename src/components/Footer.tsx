import { Sparkles } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Footer({ onNavigate }: { onNavigate: (page: "about" | "faq" | "contact") => void }) {
  return (
    <footer className="border-t border-white/10 bg-ink-950/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Logo size="sm" />
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/55">
            <button onClick={() => onNavigate("about")} className="hover:text-white transition">About</button>
            <button onClick={() => onNavigate("faq")} className="hover:text-white transition">FAQ</button>
            <button onClick={() => onNavigate("contact")} className="hover:text-white transition">Contact</button>
          </nav>
        </div>
        <p className="mt-6 text-xs text-white/40 leading-relaxed max-w-2xl">
          FinWise AI provides general financial education for learning purposes only. It does not
          offer personalized financial, investment, tax, or legal advice. Always verify current
          rates and rules with official sources such as RBI, SEBI, the Income Tax Department, or the
          GST Council before making financial decisions.
        </p>
        <div className="mt-5 flex items-center justify-between text-xs text-white/35">
          <span>© {new Date().getFullYear()} FinWise AI. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Powered by <Sparkles size={12} className="text-brand-400" /> Gemini
          </span>
        </div>
      </div>
    </footer>
  );
}
