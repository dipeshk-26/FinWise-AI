import { useState, type FormEvent } from "react";
import { ArrowLeft, Mail, MessageSquare, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Logo } from "@/components/Logo";

export function ContactPage({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "ok" | "error">("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("busy");
    // Simulated send (no email backend in this environment).
    await new Promise((r) => setTimeout(r, 900));
    setStatus("ok");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="min-h-screen bg-aurora">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-fade-up">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-white/55 hover:text-white mb-6">
          <ArrowLeft size={16} /> Back to chat
        </button>

        <div className="mb-8">
          <Logo size="md" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">Contact Us</h1>
        <p className="mt-3 text-white/55">
          Questions, feedback, or suggestions? Send us a message and we'll get back to you.
        </p>

        <div className="mt-6 rounded-xl border border-white/10 bg-ink-900/60 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center">
            <Mail size={18} className="text-brand-300" />
          </div>
          <div>
            <div className="text-sm font-medium text-white">Email</div>
            <div className="text-sm text-white/55">support@finwiseai.app</div>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-ink-900/60 p-6">
          <div>
            <label className="block text-xs font-medium text-white/60 mb-1.5">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg bg-ink-850 border border-white/10 px-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/60 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-ink-850 border border-white/10 px-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/60 mb-1.5">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full rounded-lg bg-ink-850 border border-white/10 px-3 py-2.5 text-sm text-white placeholder-white/30 focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition resize-none"
              placeholder="How can we help?"
            />
          </div>

          {status === "ok" && (
            <div className="flex items-center gap-2 text-sm text-emerald-300">
              <CheckCircle2 size={16} /> Thanks! Your message has been received.
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 text-sm text-red-300">
              <AlertCircle size={16} /> Something went wrong. Please try again.
            </div>
          )}

          <button
            type="submit"
            disabled={status === "busy"}
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:opacity-95 disabled:opacity-60 transition"
          >
            {status === "busy" ? <Loader2 size={16} className="animate-spin" /> : <MessageSquare size={16} />}
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
