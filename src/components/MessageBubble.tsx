import { useState } from "react";
import { Copy, Check, Sparkles, User } from "lucide-react";
import type { Message } from "@/types/database";
import { TypingIndicator } from "@/components/TypingIndicator";

interface Props {
  message: Message;
  isLastAssistantPending?: boolean;
}

export function MessageBubble({ message, isLastAssistantPending }: Props) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const isPending = message.role === "assistant" && isLastAssistantPending && !message.content;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  }

  return (
    <div className={`flex gap-3 animate-fade-up ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`h-8 w-8 shrink-0 rounded-lg flex items-center justify-center ${
          isUser ? "bg-ink-700" : "bg-brand-gradient shadow-glow"
        }`}
      >
        {isUser ? <User size={15} className="text-white/80" /> : <Sparkles size={15} className="text-white" />}
      </div>

      <div className={`group max-w-[85%] sm:max-w-[75%] ${isUser ? "items-end" : "items-start"} flex flex-col`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
            isUser
              ? "bg-brand-600/90 text-white rounded-tr-sm"
              : "bg-ink-850 border border-white/10 text-white/90 rounded-tl-sm"
          }`}
        >
          {isPending ? <TypingIndicator /> : message.content}
        </div>

        {!isUser && !isPending && message.content && (
          <button
            onClick={copy}
            className="mt-1 flex items-center gap-1 text-[11px] text-white/40 hover:text-white/70 transition opacity-0 group-hover:opacity-100"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
    </div>
  );
}
