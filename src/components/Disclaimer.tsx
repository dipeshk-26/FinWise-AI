import { ShieldAlert } from "lucide-react";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex items-start gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs text-amber-200/80">
        <ShieldAlert size={14} className="mt-0.5 shrink-0" />
        <p>
          Educational information only — not personalized financial advice. Always verify
          current rates and rules with official sources.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
      <div className="flex items-center gap-2 text-amber-200">
        <ShieldAlert size={18} />
        <h3 className="font-display font-semibold text-sm">Disclaimer</h3>
      </div>
      <p className="mt-2 text-sm text-amber-100/70 leading-relaxed">
        FinWise AI provides general financial education for learning purposes only. It does
        not offer personalized financial, investment, tax, or legal advice. Information about
        rates, rules, and regulations may change over time — always confirm with official
        sources such as RBI, SEBI, the Income Tax Department, or the GST Council before making
        decisions. Never share passwords, OTPs, card details, or banking credentials with this
        chatbot.
      </p>
    </div>
  );
}
