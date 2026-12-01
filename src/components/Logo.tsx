import { Sparkles } from "lucide-react";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = {
    sm: { box: "h-8 w-8", icon: 16, text: "text-lg" },
    md: { box: "h-10 w-10", icon: 20, text: "text-xl" },
    lg: { box: "h-14 w-14", icon: 28, text: "text-3xl" },
  }[size];

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${dims.box} rounded-xl bg-brand-gradient flex items-center justify-center shadow-glow`}
      >
        <Sparkles size={dims.icon} className="text-white" />
      </div>
      <div className="leading-tight">
        <div className={`font-display font-semibold tracking-tight ${dims.text} text-white`}>
          FinWise<span className="text-brand-400"> AI</span>
        </div>
        {size === "lg" && (
          <div className="text-xs text-white/50 font-normal">Understand Finance. Make Smarter Decisions.</div>
        )}
      </div>
    </div>
  );
}
