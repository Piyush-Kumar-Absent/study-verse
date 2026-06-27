import React from "react";
import { Trophy, Award, Zap, Flame, Shield, Star, Users, ArrowUpRight } from "lucide-react";
import { UserProfile } from "../types";
import { LEADERBOARD_STUDENTS } from "../data";

interface GamificationViewProps {
  user: UserProfile;
}

export const GamificationView: React.FC<GamificationViewProps> = ({ user }) => {
  const progressPct = Math.min(100, Math.round((user.xp / user.xpToNextLevel) * 100));

  const badges = [
    { id: 1, title: "Flow State Novice", desc: "Completed 5 consecutive 25m Pomodoros", icon: Flame, color: "text-[#feab4e]", bg: "bg-[#feab4e]/15", unlocked: true },
    { id: 2, title: "Organic Chemist", desc: "Reached 75% curriculum mastery in OChem", icon: Shield, color: "text-[#47cde6]", bg: "bg-[#47cde6]/15", unlocked: true },
    { id: 3, title: "Night Owl Scholar", desc: "Logged deep study session after 10 PM", icon: Star, color: "text-purple-400", bg: "bg-purple-500/15", unlocked: true },
    { id: 4, title: "Cognitive Grandmaster", desc: "Maintain a 30-day continuous study streak", icon: Trophy, color: "text-slate-500", bg: "bg-slate-800", unlocked: false },
  ];

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-6xl animate-fadeIn">
      {/* Title Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#feab4e]/15 text-[#feab4e] text-xs font-extrabold tracking-wider uppercase">
          <Trophy className="w-3.5 h-3.5" />
          <span>Neuroscience Achievement Center</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Gamified <span className="text-[#feab4e]">Motivation</span>
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Earn XP, unlock achievement badges, and climb the global scholar leaderboard as you complete daily curriculum sessions.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column: Stats & Badges */}
        <div className="lg:col-span-7 space-y-8">
          {/* Main Hero Achievement HUD Card */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-[#feab4e]/30 ambient-glow-amber bg-gradient-to-br from-[#171f33] to-[#0b1326] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Trophy className="w-48 h-48 text-[#feab4e]" />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-5">
                <img
                  className="w-20 h-20 rounded-2xl ring-4 ring-[#feab4e]/50 object-cover shadow-2xl"
                  src={user.avatar}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="px-3 py-1 bg-[#feab4e]/20 text-[#feab4e] text-xs font-extrabold rounded-full uppercase tracking-wider">
                    Level {user.level} Scholar
                  </span>
                  <h2 className="text-3xl font-extrabold text-white mt-1.5">{user.name}</h2>
                  <p className="text-xs text-slate-300">
                    Current Streak: <span className="text-[#feab4e] font-bold">{user.streakDays} Days</span>
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Scholastic XP</p>
                <p className="text-3xl font-black text-[#47cde6] font-mono">{user.xp.toLocaleString()} XP</p>
              </div>
            </div>

            {/* Level Progress */}
            <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
              <div className="flex justify-between text-xs font-semibold mb-2 text-slate-300">
                <span>Level {user.level} Progress</span>
                <span className="text-[#feab4e]">{progressPct}% ({user.xp} / {user.xpToNextLevel} XP)</span>
              </div>
              <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-[#feab4e] via-amber-400 to-[#47cde6] rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(254,171,78,0.8)]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2 text-right">
                Next reward: <span className="text-white font-medium">Neuroscience Focus Badges + Gold Avatar Frame</span>
              </p>
            </div>
          </div>

          {/* Badges Grid */}
          <div className="glass-panel p-8 rounded-3xl border border-white/10 bg-[#0b1326]/90">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#47cde6]" />
              <span>Unlocked Badges & Quests</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badges.map((b) => {
                const IconComp = b.icon;
                return (
                  <div
                    key={b.id}
                    className={`p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                      b.unlocked
                        ? "bg-[#121c33] border-white/10 hover:border-[#feab4e]/50 shadow-lg"
                        : "bg-[#0b1326]/60 border-white/5 opacity-40"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-2xl ${b.bg} flex items-center justify-center ${b.color} flex-shrink-0`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white flex items-center gap-2">
                        <span>{b.title}</span>
                        {!b.unlocked && <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">LOCKED</span>}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Leaderboard */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-8 rounded-3xl border border-cyan-400/20 shadow-2xl bg-[#0b1326]/95">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Users className="w-6 h-6 text-[#47cde6]" />
                  <span>Global Leaderboard</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">Top study streaks updated in real-time</p>
              </div>

              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold animate-pulse">
                LIVE Flow
              </span>
            </div>

            {/* List */}
            <div className="pt-6 space-y-3">
              {LEADERBOARD_STUDENTS.map((s) => {
                const isYou = s.name.includes("(You)");
                return (
                  <div
                    key={s.rank}
                    className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                      isYou
                        ? "bg-gradient-to-r from-cyan-900/40 to-slate-900 border-[#47cde6] shadow-[0_0_20px_rgba(71,205,230,0.25)]"
                        : "bg-[#121c33] border-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0 ${
                          s.rank === 1
                            ? "bg-[#feab4e] text-[#0b1326]"
                            : s.rank === 2
                            ? "bg-slate-300 text-[#0b1326]"
                            : s.rank === 3
                            ? "bg-amber-600 text-white"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        #{s.rank}
                      </div>

                      <img
                        className="w-10 h-10 rounded-xl object-cover ring-2 ring-white/10 flex-shrink-0"
                        src={s.avatar}
                        alt={s.name}
                        referrerPolicy="no-referrer"
                      />

                      <div className="min-w-0">
                        <p className={`font-bold text-sm truncate ${isYou ? "text-[#47cde6]" : "text-white"}`}>
                          {s.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Level {s.level} • <span className="text-[#feab4e] font-semibold">{s.streak}d Streak</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0 pl-2">
                      <p className="font-mono font-bold text-xs text-white">{s.xp.toLocaleString()} XP</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <button 
                onClick={() => alert("Invite friends via Discord link to challenge study streaks!")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#47cde6] hover:underline cursor-pointer"
              >
                <span>Challenge Study Verse Community</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
