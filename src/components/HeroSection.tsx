import React from "react";
import { Sparkles, ArrowRight, Calendar, Zap } from "lucide-react";
import { NavigationTab, UserProfile } from "../types";

interface HeroSectionProps {
  onNavigate: (tab: NavigationTab) => void;
  user: UserProfile;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, user }) => {
  return (
    <section className="container mx-auto px-6 md:px-12 pt-12 pb-24 grid lg:grid-cols-2 gap-16 items-center min-h-[800px]">
      {/* Left Column: Copy & Actions */}
      <div className="space-y-8 z-10">
        {/* Badge */}
        <div 
          onClick={() => onNavigate("tasks")}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3a656e]/20 border border-[#47cde6]/30 text-cyan-300 text-xs font-semibold tracking-wide cursor-pointer hover:bg-[#3a656e]/30 transition-all"
        >
          <Sparkles className="w-4 h-4 text-[#47cde6]" />
          <span>New: AI Task Prioritization 2.0</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold max-w-xl leading-[1.1] tracking-tight text-white">
          Your AI Study Companion That{" "}
          <span className="text-gradient-primary">Understands You</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
          Plan smarter, study better, complete tasks, reduce pressure, and level up your academic journey with a personalized learning flow.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            onClick={() => onNavigate("assistant")}
            className="px-8 py-4 bg-[#47cde6] text-[#0b1326] rounded-xl font-bold text-base ambient-glow hover:translate-y-[-2px] active:translate-y-[0px] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            Start Learning
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => onNavigate("planner")}
            className="px-8 py-4 glass-panel border border-white/15 rounded-xl font-bold text-base text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-5 h-5 text-cyan-300" />
            Create Study Plan
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex items-center gap-6 pt-6">
          <div className="flex -space-x-3 overflow-hidden">
            <img 
              className="inline-block h-10 w-10 rounded-full ring-2 ring-[#0b1326] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1cy1zVYfHRCEL6_HyMIG3OISZpBwmNMHb1gRUxODAXegl5KPgcHrEGaTRVq6CGHgSkKHiUxKw2ruKPROn6ftqqdF5G6xPCoE33fXaZUjDrYGSvAuGDM5mrhylDMN1ERPHKeg0bU-PZLikTAkmotU6tzhuuOHDE-Ig2qV2yWUJIOebROJe4KFLPaTjgNGkgPRfvzh666TjdO1BXneF0MU5egvXi85cwYKEmP_QvfU02oF7Ny7CYi4ust6W4meY8blbw9OQ-1vgrNc" 
              alt="Student 1"
              referrerPolicy="no-referrer"
            />
            <img 
              className="inline-block h-10 w-10 rounded-full ring-2 ring-[#0b1326] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaK5JlCJOxZKDYshyf4NE-eJZkXNOvyQGM4QI0zY4E0mkVoblFIU9t_uvrzTDLe69AYFr3ZcmZ3V_T5etJh_tYlyIHDTrpY2aosDWP8X5PzyhLQ1NEXkFC9dAWDDPhslxeSim84_HsNA9wQ-juFM5vJEGeBVFW4oAAlltaG0kcJlqEWsBtC7thNOIHG6ybmwSyXyZt65EW0w95eWDJw-XTOXzUR6L9qpJuEr3ZuFf7ae3T6kWeRFJ-LrbA8gUAnlnjJN2b1BP7IRc" 
              alt="Student 2"
              referrerPolicy="no-referrer"
            />
            <img 
              className="inline-block h-10 w-10 rounded-full ring-2 ring-[#0b1326] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy2qBxaXWaXYnMKIZ7IW0O3fJSSbX4t00URVKYaYi6xtivFlbx7W8bTfYE6j8MnFmwtuUvbGFnmV-N-YPlVkEGF1Qtoi6-onpM7iNWAZzB1RE2v9DcTI7eV1Q_-NVkrgcU9rwV7nrFPVQgtsKkI6-6WuwUyeHxfCvIW0oCye5NM7CU_lkNmwBINjsfpwkUZFq4lMb4iOV3zHE3zd00k4ATvArQrDYQOKYLhsvJnsJkYO8MWm2HNmkJsPUkDKwUZ8Tze4V_iJ1RIMM" 
              alt="Student 3"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-sm text-slate-300">
            Join <span className="text-[#47cde6] font-bold">12,000+</span> students achieving flow state
          </p>
        </div>
      </div>

      {/* Right Column: Main Illustration Pod with Floating Widgets */}
      <div className="relative flex justify-center items-center">
        {/* Backdrop Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-cyan-500/10 rounded-full blur-[100px] z-0 pointer-events-none" />

        <div className="relative z-10 animate-float w-full max-w-[520px]">
          {/* Main Pod Box */}
          <div className="aspect-square w-full rounded-3xl glass-panel p-6 sm:p-8 relative overflow-hidden shadow-2xl border border-cyan-400/20">
            <img
              className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(71,205,230,0.5)]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlLX4DEX-IPK3c0molycy6L6aYwSkyAN-FEZ0n0eBTCu7T0vEaD3gRA23qvOHuvGgPjGH8xEf4eD5LGxOE3dYVrwxuaY8dmObOBA1vqbG-p9QZvUSeldhMocpJHi4IcHhLDRYOB0WHBIIF3h7wWuDwn0ypL_Kk_VA-7Dem599bnbJqMXrpaDUcVK_jKhpyxRbP_-oUb7zvu7hVJTfAhgIBQ02zWi-hW4Z912yYhU7RO0l0fX9JJ8AYcmlIyq7nCn_Op671mfqwIUE"
              alt="Humanoid AI Assistant Pod"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating UI Widget 1: Streak */}
          <div 
            onClick={() => onNavigate("gamification")}
            className="absolute -top-5 -right-3 sm:-right-6 glass-panel p-4 rounded-2xl ambient-glow-amber border border-[#feab4e]/40 animate-pulse cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#feab4e]/20 flex items-center justify-center text-[#feab4e]">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-wider leading-none mb-1">
                  Current Streak
                </p>
                <p className="font-extrabold text-xl text-[#feab4e] leading-none">
                  {user.streakDays} Days
                </p>
              </div>
            </div>
          </div>

          {/* Floating UI Widget 2: Today's Focus */}
          <div 
            onClick={() => onNavigate("tasks")}
            className="absolute -bottom-6 -left-3 sm:-left-8 glass-panel p-5 rounded-2xl w-64 border border-[#47cde6]/30 shadow-xl cursor-pointer hover:scale-105 transition-transform"
          >
            <p className="text-xs font-semibold text-cyan-300 mb-2.5 flex items-center justify-between">
              <span>Today's Focus: {user.todayFocus}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </p>
            <div className="h-2.5 w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 rounded-full transition-all duration-1000"
                style={{ width: `${user.todayProgressPct}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] font-medium text-slate-300 text-right">
              {user.todayProgressPct}% Complete
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
