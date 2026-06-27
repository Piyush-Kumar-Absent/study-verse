import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { BentoGrid } from "./components/BentoGrid";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { StudyPlannerView } from "./components/StudyPlannerView";
import { AIAssistantView } from "./components/AIAssistantView";
import { TaskMasteryView } from "./components/TaskMasteryView";
import { GamificationView } from "./components/GamificationView";
import { NavigationTab, UserProfile, MicroTask, ChatMessage } from "./types";
import { INITIAL_USER, INITIAL_TASKS, INITIAL_CHAT } from "./data";
import { X, Bot, Lock, ArrowRight } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>("home");
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [tasks, setTasks] = useState<MicroTask[]>(INITIAL_TASKS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authEmail, setAuthEmail] = useState("");

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextCompleted = !t.completed;
          if (nextCompleted) {
            // Reward XP
            setUser((u) => ({
              ...u,
              xp: u.xp + t.xp,
              todayProgressPct: Math.min(100, u.todayProgressPct + 15),
            }));
          } else {
            setUser((u) => ({
              ...u,
              xp: Math.max(0, u.xp - t.xp),
            }));
          }
          return { ...t, completed: nextCompleted };
        }
        return t;
      })
    );
  };

  const handleAddTask = (newTask: MicroTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSendMessage = (msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg]);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authEmail.trim()) {
      setUser((u) => ({
        ...u,
        name: authEmail.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
      }));
      setAuthModalOpen(false);
      alert("✨ Logged into StudyVerse successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd] font-sans selection:bg-[#47cde6] selection:text-[#0b1326]">
      {/* Top Fixed Nav */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenAuthModal={() => setAuthModalOpen(true)}
      />

      {/* Main Content Stage */}
      <main className="pt-24 min-h-[calc(100vh-400px)]">
        {activeTab === "home" && (
          <div className="space-y-4">
            <HeroSection onNavigate={setActiveTab} user={user} />
            <BentoGrid onNavigate={setActiveTab} />
            <CTASection onStart={() => setActiveTab("assistant")} />
          </div>
        )}

        {activeTab === "planner" && <StudyPlannerView />}

        {activeTab === "assistant" && (
          <AIAssistantView
            user={user}
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        )}

        {activeTab === "tasks" && (
          <TaskMasteryView
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            user={user}
          />
        )}

        {activeTab === "gamification" && <GamificationView user={user} />}

        {(activeTab === "pricing" || activeTab === "community") && (
          <div className="container mx-auto px-6 py-24 max-w-4xl text-center space-y-6">
            <div className="w-16 h-16 bg-[#47cde6]/15 rounded-3xl flex items-center justify-center text-[#47cde6] mx-auto ambient-glow">
              <Bot className="w-8 h-8" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white capitalize">
              StudyVerse {activeTab}
            </h1>
            <p className="text-lg text-slate-300 max-w-xl mx-auto">
              {activeTab === "pricing"
                ? "Experience our free tier with 25 daily AI prompts, or unlock limitless deep flow study pods for $8/month."
                : "Join over 12,000 scholars sharing custom flashcard decks, focus playlists, and accountability challenges."}
            </p>
            <div className="pt-6">
              <button
                onClick={() => setActiveTab("assistant")}
                className="px-8 py-4 bg-[#47cde6] text-[#0b1326] font-extrabold rounded-2xl ambient-glow hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Launch Free Study Companion</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Auth Modal Simulator */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1326]/80 backdrop-blur-md p-4 animate-fadeIn">
          <div className="glass-panel w-full max-w-md rounded-3xl p-8 border border-[#47cde6]/30 shadow-2xl relative bg-[#121c33]">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center space-y-4 mb-6">
              <div className="w-12 h-12 bg-[#47cde6] rounded-2xl flex items-center justify-center text-[#0b1326] mx-auto ambient-glow">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">Scholar Authentication</h2>
              <p className="text-xs text-slate-300">
                Sign in to sync your study streaks & custom roadmap across devices.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Academic Email
                </label>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="student@university.edu"
                  required
                  className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#47cde6] text-[#0b1326] font-extrabold rounded-xl text-base ambient-glow hover:scale-[1.02] active:scale-98 transition-all cursor-pointer mt-2"
              >
                Enter StudyVerse Pod
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
