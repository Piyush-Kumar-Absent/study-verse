import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Sparkles, Loader2, Volume2, ShieldAlert } from "lucide-react";
import { ChatMessage, UserProfile } from "../types";

interface AIAssistantViewProps {
  user: UserProfile;
  messages: ChatMessage[];
  onSendMessage: (msg: ChatMessage) => void;
}

export const AIAssistantView: React.FC<AIAssistantViewProps> = ({
  user,
  messages,
  onSendMessage,
}) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    onSendMessage(userMsg);
    const sentText = input;
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: sentText,
          subject: user.todayFocus,
          currentFocus: `${user.todayFocus} (${user.todayProgressPct}% done)`,
        }),
      });
      const data = await res.json();
      
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: "ai",
        text: data.reply || "I am analyzing your curriculum progress. Let's keep leveling up!",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      onSendMessage(aiMsg);
    } catch (err) {
      console.error("AI chat error:", err);
      onSendMessage({
        id: `err-${Date.now()}`,
        sender: "ai",
        text: "⚠️ I encountered a temporary connection glitch. Let's try your prompt again!",
        timestamp: "Just now",
      });
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "Explain SN2 backside attack mechanism simply",
    "Quiz me on 3 quick organic chem flashcards",
    "How can I defeat study procrastination right now?",
    "Summarize my 12-day streak achievements",
  ];

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-5xl animate-fadeIn">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 glass-panel p-6 rounded-3xl border border-cyan-400/20">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#47cde6] flex items-center justify-center text-[#0b1326] ambient-glow relative">
            <Bot className="w-8 h-8" />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0b1326]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">StudyVerse AI Companion</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                Active HUD
              </span>
            </div>
            <p className="text-slate-300 text-xs">
              Context Aware • Linked to your <span className="text-[#feab4e] font-semibold">{user.todayFocus}</span> Focus
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => alert("HUD Voice Synthesizer active for study sessions.")}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            title="Read aloud AI responses"
          >
            <Volume2 className="w-4 h-4 text-[#47cde6]" />
            <span>Voice HUD</span>
          </button>
        </div>
      </div>

      {/* Chat Box */}
      <div className="glass-panel rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[640px] bg-[#0b1326]/95">
        {/* Messages Stage */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto space-y-6">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-4 ${m.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                  m.sender === "user"
                    ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
                    : "bg-[#47cde6] text-[#0b1326] ambient-glow"
                }`}
              >
                {m.sender === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div
                className={`max-w-2xl rounded-2xl p-5 shadow-md ${
                  m.sender === "user"
                    ? "bg-[#1d2b4d] border border-indigo-400/30 text-white rounded-tr-none"
                    : "bg-[#121c33] border border-cyan-400/20 text-slate-200 rounded-tl-none"
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-1.5 text-[10px] text-slate-400 font-medium">
                  <span>{m.sender === "user" ? user.name : "StudyVerse Companion"}</span>
                  <span>{m.timestamp}</span>
                </div>
                <div className="prose prose-invert max-w-none text-sm sm:text-base whitespace-pre-line leading-relaxed">
                  {m.text}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-2xl bg-[#47cde6]/20 border border-[#47cde6] flex items-center justify-center text-[#47cde6]">
                <Loader2 className="w-5 h-5 animate-spin" />
              </div>
              <div className="bg-[#121c33] border border-white/5 rounded-2xl p-4 text-slate-400 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#47cde6] animate-spin" />
                <span>Companion is parsing your study flow & formulating response...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Suggest Prompts */}
        <div className="px-6 py-3 border-t border-white/5 bg-[#0e172d] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 flex-shrink-0 mr-1">
            <Sparkles className="w-3 h-3 text-[#feab4e]" />
            <span>Suggested:</span>
          </span>
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => setInput(qp)}
              className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#47cde6]/40 hover:bg-white/10 text-xs text-slate-300 transition-all cursor-pointer whitespace-nowrap flex-shrink-0"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Footer */}
        <form onSubmit={handleSend} className="p-4 sm:p-6 border-t border-white/10 bg-[#121c33]">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask StudyVerse anything about ${user.todayFocus} or general study methods...`}
              disabled={loading}
              className="flex-1 bg-[#0b1326] border border-white/15 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm placeholder:text-slate-500 transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-4 bg-[#47cde6] text-[#0b1326] font-bold rounded-2xl ambient-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-40 cursor-pointer flex-shrink-0 shadow-lg"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
