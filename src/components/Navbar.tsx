import React from "react";
import { Bot, Zap, Sparkles, Award } from "lucide-react";
import { NavigationTab, UserProfile } from "../types";

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  user: UserProfile;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onOpenAuthModal,
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 nav-glass z-50 border-b border-white/10 px-6 md:px-12 flex items-center justify-between transition-all">
      {/* Brand */}
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setActiveTab("home")}
      >
        <div className="w-10 h-10 bg-[#47cde6] rounded-xl flex items-center justify-center ambient-glow group-hover:scale-105 transition-transform">
          <Bot className="w-6 h-6 text-[#0b1326]" />
        </div>
        <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-white via-cyan-200 to-[#47cde6] bg-clip-text text-transparent">
          StudyVerse
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 font-medium text-sm">
        <button
          onClick={() => setActiveTab("home")}
          className={`transition-colors ${activeTab === "home" ? "text-[#47cde6] font-semibold" : "text-slate-300 hover:text-white"}`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("planner")}
          className={`transition-colors flex items-center gap-1.5 ${activeTab === "planner" ? "text-[#47cde6] font-semibold" : "text-slate-300 hover:text-white"}`}
        >
          <Sparkles className="w-4 h-4 text-[#feab4e]" />
          Study Planner
        </button>
        <button
          onClick={() => setActiveTab("assistant")}
          className={`transition-colors ${activeTab === "assistant" ? "text-[#47cde6] font-semibold" : "text-slate-300 hover:text-white"}`}
        >
          AI Companion
        </button>
        <button
          onClick={() => setActiveTab("tasks")}
          className={`transition-colors ${activeTab === "tasks" ? "text-[#47cde6] font-semibold" : "text-slate-300 hover:text-white"}`}
        >
          Task Mastery
        </button>
        <button
          onClick={() => setActiveTab("gamification")}
          className={`transition-colors flex items-center gap-1 ${activeTab === "gamification" ? "text-[#47cde6] font-semibold" : "text-slate-300 hover:text-white"}`}
        >
          <Award className="w-4 h-4 text-emerald-400" />
          Gamification
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Quick Streak indicator */}
        <div 
          onClick={() => setActiveTab("gamification")}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#feab4e]/10 border border-[#feab4e]/30 text-[#feab4e] text-xs font-bold cursor-pointer hover:bg-[#feab4e]/20 transition-all"
        >
          <Zap className="w-3.5 h-3.5 fill-current animate-pulse" />
          <span>{user.streakDays}d Streak</span>
        </div>

        <button 
          onClick={onOpenAuthModal}
          className="px-5 py-2 rounded-full text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all"
        >
          Log In
        </button>
        <button 
          onClick={() => setActiveTab("planner")}
          className="px-6 py-2 bg-[#47cde6] text-[#0b1326] font-semibold rounded-full text-sm ambient-glow hover:scale-105 active:scale-95 transition-all"
        >
          Get Started
        </button>
      </div>
    </nav>
  );
};
