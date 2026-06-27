import React from "react";
import { Brain, Trophy, CheckCircle2, LayoutTemplate } from "lucide-react";
import { NavigationTab } from "../types";

interface BentoGridProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ onNavigate }) => {
  return (
    <section className="container mx-auto px-6 md:px-12 py-24">
      {/* Header */}
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
          Master Your <span className="text-[#47cde6]">Curriculum</span>
        </h2>
        <p className="text-slate-300 max-w-2xl mx-auto text-lg">
          We've combined neuroscience with advanced AI to create a study experience that keeps you engaged and moving forward.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Feature 1: Personalized Strategies (col-span-2) */}
        <div 
          onClick={() => onNavigate("planner")}
          className="md:col-span-2 glass-panel p-8 sm:p-10 rounded-[2rem] flex flex-col justify-between group hover:border-[#47cde6]/50 transition-all duration-500 overflow-hidden relative cursor-pointer min-h-[320px]"
        >
          <div className="max-w-md relative z-10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#47cde6]/15 flex items-center justify-center text-[#47cde6]">
              <Brain className="w-7 h-7" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-200 transition-colors">
              Personalized Study Strategies
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              Our AI analyzes your learning speed and memory retention to build a custom roadmap for every subject, from physics to philosophy.
            </p>
          </div>

          <div className="absolute right-0 bottom-0 w-3/5 h-full opacity-40 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700 pointer-events-none">
            <div 
              className="w-full h-full bg-cover bg-left"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCsS67cOi5ZsockNRYHQLDx8kAfLp__azU9XDA86iJev_MwQGSXQDEz6aLw4CzdaHPNLxQ6OZZo2GA0ujeoL6q39e9piRIpeSoeJLFVujA0xxRzNzuH8WmKCwK7TCDk6vE7LHx-UFW3q_gbab7QvNAe9Sop5YD-8LSy7FZVobqunGVr9ChUR6xtHZmiXgXFR_tAV9XaC7FSyGb5TcgtGJ67A55lnwGWGdJqT_ddlUwtoyFUkDthUKNADz9hRh8nJYBqeQso9YkW2gU')`
              }}
            />
          </div>
        </div>

        {/* Feature 2: Gamified Motivation */}
        <div 
          onClick={() => onNavigate("gamification")}
          className="glass-panel p-8 sm:p-10 rounded-[2rem] border border-[#feab4e]/20 flex flex-col justify-between group hover:bg-[#feab4e]/5 hover:border-[#feab4e]/40 transition-all cursor-pointer min-h-[320px]"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 bg-[#feab4e]/15 rounded-2xl flex items-center justify-center text-[#feab4e] ambient-glow-amber">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-[#feab4e] transition-colors">
              Gamified Motivation
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              Earn XP, unlock badges, and climb the leaderboard as you complete study sessions. Turning hard work into an epic quest.
            </p>
          </div>
          <div className="mt-8 flex gap-2">
            <div className="px-3.5 py-1.5 bg-[#feab4e]/20 text-[#feab4e] rounded-full text-xs font-bold tracking-wider uppercase">
              Lvl 24
            </div>
            <div className="px-3.5 py-1.5 bg-cyan-400/20 text-cyan-300 rounded-full text-xs font-bold tracking-wider uppercase">
              +500 XP
            </div>
          </div>
        </div>

        {/* Feature 3: Task Mastery */}
        <div 
          onClick={() => onNavigate("tasks")}
          className="glass-panel p-8 sm:p-10 rounded-[2rem] border border-cyan-400/20 group hover:scale-[1.02] hover:border-cyan-400/40 transition-all cursor-pointer flex flex-col justify-between min-h-[320px]"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 bg-cyan-400/15 rounded-2xl flex items-center justify-center text-cyan-300 ambient-glow">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
              Task Mastery
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              Smart prioritization breaks down massive projects into manageable micro-tasks so you never feel overwhelmed.
            </p>
          </div>
          <div className="pt-4 flex items-center gap-2 text-xs font-semibold text-cyan-300">
            <span>Explore Prioritization 2.0</span>
            <span>â</span>
          </div>
        </div>

        {/* Feature 4: Immersive HUD Preview (col-span-2) */}
        <div 
          onClick={() => onNavigate("assistant")}
          className="md:col-span-2 glass-panel p-3 sm:p-4 rounded-[2rem] relative overflow-hidden group cursor-pointer min-h-[460px] flex items-end border border-white/10 hover:border-cyan-400/40 transition-all duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-transparent pointer-events-none z-10" />
          <div className="absolute inset-0 rounded-[1.75rem] overflow-hidden">
            <img 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLCULgNaN7WaXduTnHYNztmNRA6i-h5R7SA1XSvQ3SjR8tXcZk5BV-x7OcJTv_pKJ8W2fhplJNE8kQxSemm2xxJoEOqph6yyIWvRs6_DDj0nsRe6st5pgxi462Ja0U7uz9d3GCAQzdLLVynwRfr3WJITDiKMyAQ-1ecI_qSl4szPtGvHXCha558_Lt0A89BDpy0JBQMtWOGzHMqxE-swCazcUwO0itI0cxng29GLuZLMDfugTH4rX91fPRqMtdS7sZdL4-3d38K9c"
              alt="Immersive Study HUD"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-20 m-4 sm:m-6 p-6 glass-panel rounded-2xl border border-white/20 backdrop-blur-2xl max-w-md shadow-2xl bg-[#0b1326]/85">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-1.5">
              <LayoutTemplate className="w-4 h-4" />
              <span>HUD Focus Mode</span>
            </div>
            <p className="text-2xl font-bold text-white mb-2">Immersive HUD</p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Focus-mode interface designed to eliminate distractions and maximize flow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
