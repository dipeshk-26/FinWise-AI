import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Globe, Eraser, AlertCircle, Loader2, PanelLeftOpen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { askGemini } from "@/lib/gemini";
import type { Chat, Message } from "@/types/database";
import type { ChatTurn } from "@/lib/gemini";
import { Sidebar } from "@/components/Sidebar";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { MessageBubble } from "@/components/MessageBubble";
import { ChatInput } from "@/components/ChatInput";
import { Disclaimer } from "@/components/Disclaimer";
import type { FinanceCategory } from "@/data/finance";

type ChatWithLast = Chat & { last_message?: string };

export function ChatExperience({ onNavigate }: { onNavigate: (page: "about" | "faq" | "contact") => void }) {
  const { user, signOut } = useAuth();
  const [chats, setChats] = useState<ChatWithLast[]>([]);
  const [loadingChats, setLoadingChats] = useState(true);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "hi">("en");

  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadChats = useCallback(async () => {
    if (!user) return;
    setLoadingChats(true);
    const { data, error } = await supabase
      .from("chats")
      .select("*")
      .order("updated_at", { ascending: false });
    if (!error && data) setChats(data as ChatWithLast[]);
    setLoadingChats(false);
  }, [user]);

  useEffect(() => {
    loadChats();
  }, [loadChats]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, busy]);

  async function selectChat(chat: Chat) {
    if (activeChat?.id === chat.id) {
      setSidebarOpen(false);
      return;
    }
    setActiveChat(chat);
    setLanguage(chat.language);
    setError(null);
    setSidebarOpen(false);
    setLoadingMessages(true);
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("chat_id", chat.id)
      .order("created_at", { ascending: true });
    if (error) {
      setError("Could not load this conversation.");
    } else {
      setMessages((data as Message[]) ?? []);
    }
    setLoadingMessages(false);
  }

  function newChat() {
    setActiveChat(null);
    setMessages([]);
    setError(null);
    setSidebarOpen(false);
  }

  async function deleteChat(id: string) {
    const { error } = await supabase.from("chats").delete().eq("id", id);
    if (error) {
      setError("Could not delete this conversation.");
      return;
    }
    if (activeChat?.id === id) newChat();
    setChats((prev) => prev.filter((c) => c.id !== id));
  }

  async function clearMessages() {
    if (!activeChat) return;
    const { error } = await supabase.from("messages").delete().eq("chat_id", activeChat.id);
    if (error) {
      setError("Could not clear messages.");
      return;
    }
    setMessages([]);
  }

  function buildTitle(text: string): string {
    const clean = text.replace(/\s+/g, " ").trim();
    return clean.length > 40 ? clean.slice(0, 40) + "…" : clean;
  }

  async function sendMessage(text: string) {
    if (!user || busy) return;
    setError(null);

    let chat = activeChat;
    let chatId = chat?.id ?? null;

    // Create a chat row if this is a new conversation.
    if (!chatId) {
      const { data: newChatRow, error: chatErr } = await supabase
        .from("chats")
        .insert({ title: buildTitle(text), language })
        .select()
        .single();
      if (chatErr || !newChatRow) {
        setError("Could not start a new conversation. Please try again.");
        return;
      }
      chat = newChatRow as Chat;
      chatId = chat.id;
      setActiveChat(chat);
      setChats((prev) => [chat as ChatWithLast, ...prev]);
    }

    // Insert user message.
    const userMsg: Message = {
      id: crypto.randomUUID(),
      chat_id: chatId,
      user_id: user.id,
      role: "user",
      content: text,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);

    const { error: insertErr } = await supabase
      .from("messages")
      .insert({ chat_id: chatId, role: "user", content: text });
    if (insertErr) {
      // Still continue to ask Gemini; DB write is best-effort here.
      console.error("insert user msg", insertErr);
    }

    // Update chat timestamp + title (if first message).
    await supabase.from("chats").update({ updated_at: new Date().toISOString() }).eq("id", chatId);

    // Ask Gemini.
    setBusy(true);
    const history: ChatTurn[] = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }));
    try {
      const reply = await askGemini(history, language, (await supabase.auth.getSession()).data.session?.access_token ?? "");

      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        chat_id: chatId,
        user_id: user.id,
        role: "assistant",
        content: reply,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);

      const { error: aErr } = await supabase
        .from("messages")
        .insert({ chat_id: chatId, role: "assistant", content: reply });
      if (aErr) console.error("insert assistant msg", aErr);

      await supabase.from("chats").update({ updated_at: new Date().toISOString() }).eq("id", chatId);
      setChats((prev) =>
        prev.map((c) => (c.id === chatId ? { ...c, updated_at: new Date().toISOString(), last_message: text } : c)),
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setError(msg);
    } finally {
      setBusy(false);
    }
  }

  function pickCategory(c: FinanceCategory) {
    setLanguage(c && language === "hi" ? "hi" : language);
    sendMessage(language === "hi" ? c.promptHi : c.prompt);
  }

  function pickQuestion(q: string) {
    sendMessage(q);
  }

  return (
    <div className="flex h-screen bg-aurora overflow-hidden">
      <Sidebar
        chats={chats}
        activeChatId={activeChat?.id ?? null}
        loadingChats={loadingChats}
        onSelect={(id) => {
          const chat = chats.find((c) => c.id === id);
          if (chat) selectChat(chat);
        }}
        onNew={newChat}
        onDelete={deleteChat}
        onSignOut={signOut}
        onNavigate={onNavigate}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center gap-3 px-4 sm:px-6 h-14 border-b border-white/10 bg-ink-950/70 backdrop-blur">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-white/60 hover:text-white"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <button
            onClick={() => setSidebarOpen(true)}
            className="hidden lg:flex text-white/40 hover:text-white"
            aria-label="Open sidebar"
          >
            <PanelLeftOpen size={18} />
          </button>

          <div className="flex-1 min-w-0">
            <h2 className="font-display text-sm font-semibold text-white truncate">
              {activeChat ? activeChat.title : "FinWise AI"}
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-ink-850 border border-white/10">
            <button
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                language === "en" ? "bg-brand-gradient text-white" : "text-white/55 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("hi")}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                language === "hi" ? "bg-brand-gradient text-white" : "text-white/55 hover:text-white"
              }`}
            >
              हिं
            </button>
          </div>

          {activeChat && messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-ink-850 transition"
              title="Clear messages in this chat"
            >
              <Eraser size={14} />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}

          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="hidden sm:flex items-center gap-1.5 text-xs text-white/50 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-ink-850 transition"
            title="Toggle language"
          >
            <Globe size={14} />
          </button>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {!activeChat && messages.length === 0 ? (
            <WelcomeScreen
              language={language}
              onPickQuestion={pickQuestion}
              onPickCategory={pickCategory}
            />
          ) : (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
              {loadingMessages && (
                <div className="flex items-center justify-center py-10 text-white/40">
                  <Loader2 className="animate-spin" size={20} />
                </div>
              )}
              {!loadingMessages &&
                messages.map((m, i) => {
                  const isLast = i === messages.length - 1;
                  const isLastAssistantPending = isLast && m.role === "assistant" && busy && !m.content;
                  return (
                    <MessageBubble
                      key={m.id}
                      message={m}
                      isLastAssistantPending={isLastAssistantPending}
                    />
                  );
                })}
              {busy && (messages.length === 0 || messages[messages.length - 1]?.role === "user") && (
                <MessageBubble
                  message={{
                    id: "pending",
                    chat_id: activeChat?.id ?? "",
                    user_id: user?.id ?? "",
                    role: "assistant",
                    content: "",
                    created_at: new Date().toISOString(),
                  }}
                  isLastAssistantPending
                />
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {error && (
          <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pb-2">
            <div className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/5 px-3 py-2.5 text-sm text-red-300">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          </div>
        )}

        <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pb-2">
          <Disclaimer compact />
        </div>

        <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pb-4">
          <ChatInput onSend={sendMessage} disabled={!user} busy={busy} language={language} />
        </div>
      </div>
    </div>
  );
}
