import { Plus, MessageSquare, Trash2, X, LogOut, Info, HelpCircle, Mail } from "lucide-react";
import type { ChatWithLastMessage } from "@/types/database";
import { Logo } from "@/components/Logo";

interface Props {
  chats: ChatWithLastMessage[];
  activeChatId: string | null;
  loadingChats: boolean;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onSignOut: () => void;
  onNavigate: (page: "about" | "faq" | "contact") => void;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({
  chats,
  activeChatId,
  loadingChats,
  onSelect,
  onNew,
  onDelete,
  onSignOut,
  onNavigate,
  open,
  onClose,
}: Props) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-ink-950/95 backdrop-blur-xl border-r border-white/10 flex flex-col transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <Logo size="sm" />
          <button onClick={onClose} className="lg:hidden text-white/50 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="p-3">
          <button
            onClick={onNew}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand-gradient py-2.5 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition"
          >
            <Plus size={16} />
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-2">
          <div className="px-2 py-2 text-[11px] uppercase tracking-wider text-white/35 font-semibold">
            Chat History
          </div>
          {loadingChats ? (
            <div className="space-y-2 px-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-12 rounded-lg bg-ink-850 animate-pulse" />
              ))}
            </div>
          ) : chats.length === 0 ? (
            <p className="px-2 py-4 text-xs text-white/35">No conversations yet. Start a new chat to begin.</p>
          ) : (
            <ul className="space-y-1">
              {chats.map((chat) => (
                <li key={chat.id}>
                  <div
                    className={`group flex items-center gap-2 rounded-lg px-2.5 py-2 cursor-pointer transition ${
                      activeChatId === chat.id
                        ? "bg-ink-800 border border-brand-400/30"
                        : "hover:bg-ink-850 border border-transparent"
                    }`}
                    onClick={() => onSelect(chat.id)}
                  >
                    <MessageSquare size={15} className="text-white/40 shrink-0" />
                    <span className="flex-1 truncate text-sm text-white/75">{chat.title}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDelete(chat.id); }}
                      className="opacity-0 group-hover:opacity-100 text-white/40 hover:text-red-400 transition"
                      aria-label="Delete chat"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-white/10 p-2 space-y-1">
          <button
            onClick={() => onNavigate("about")}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-ink-850 transition"
          >
            <Info size={15} /> About FinWise AI
          </button>
          <button
            onClick={() => onNavigate("faq")}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-ink-850 transition"
          >
            <HelpCircle size={15} /> FAQ
          </button>
          <button
            onClick={() => onNavigate("contact")}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-ink-850 transition"
          >
            <Mail size={15} /> Contact
          </button>
          <button
            onClick={onSignOut}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-ink-850 transition"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
