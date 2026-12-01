import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Send, Loader2 } from "lucide-react";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
  busy?: boolean;
  language: "en" | "hi";
}

export function ChatInput({ onSend, disabled, busy, language }: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }, [value]);

  function send() {
    const trimmed = value.trim();
    if (!trimmed || disabled || busy) return;
    onSend(trimmed);
    setValue("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  const placeholder = language === "hi"
    ? "वित्त के बारे में कुछ भी पूछें… (Enter दबाकर भेजें)"
    : "Ask anything about finance… (Press Enter to send)";

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/80 backdrop-blur p-2.5 flex items-end gap-2 focus-within:border-brand-400/60 transition">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        placeholder={placeholder}
        className="flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white placeholder-white/35 outline-none max-h-40"
      />
      <button
        onClick={send}
        disabled={!value.trim() || disabled || busy}
        className="h-9 w-9 shrink-0 rounded-xl bg-brand-gradient flex items-center justify-center text-white shadow-glow disabled:opacity-40 disabled:shadow-none hover:opacity-95 transition"
        aria-label="Send message"
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
      </button>
    </div>
  );
}
