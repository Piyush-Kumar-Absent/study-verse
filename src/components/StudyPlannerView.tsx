import React, { useState } from "react";
import { Calendar, Clock, BookOpen, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { StudyPlan } from "../types";

export const StudyPlannerView: React.FC = () => {
  const [subject, setSubject] = useState("Organic Chemistry");
  const [examDate, setExamDate] = useState("In 3 Weeks");
  const [currentLevel, setCurrentLevel] = useState("Intermediate");
  const [dailyHours, setDailyHours] = useState(2);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<StudyPlan | null>({
    subject: "Organic Chemistry",
    examDate: "In 3 Weeks",
    dailyHours: 2,
    roadmapMarkdown: `### 🎯 AI Personalized Study Roadmap: Organic Chemistry

**Neuroscience Strategy:** Active recall paired with spaced repetition. Focusing heavily on carbonyl condensation and reaction mechanisms to maximize retention before your deadline.

#### Phase 1: Foundation & Nomenclature (Days 1 - 4)
- [ ] Review functional group priorities & stereochemistry (R/S designations).
- [ ] Practice 20 mechanism arrow-pushing exercises.
- [ ] **Bonus XP:** Complete chapter summary flashcards (+150 XP).

#### Phase 2: Core Reaction Mechanisms (Days 5 - 11)
- [ ] Master Electrophilic Addition to Alkenes/Alkynes.
- [ ] Drill Nucleophilic Substitution (SN1 vs SN2 kinetics & solvent effects).
- [ ] Synthesize Grignard reagent pathways.

#### Phase 3: Advanced Synthesis & Spectroscopy (Days 12 - 17)
- [ ] Decode NMR (1H and 13C chemical shifts) & IR spectrum puzzles.
- [ ] Solve multi-step retrograde synthesis problems.

#### Phase 4: Mock Exam & Rapid Refresh (Days 18 - 21)
- [ ] Timed practice test under HUD Focus conditions.
- [ ] Weak-point targeted review with AI Companion.`
  });

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/ai/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, examDate, currentLevel, dailyHours }),
      });
      const data = await res.json();
      if (data.plan) {
        setPlan({
          subject,
          examDate,
          dailyHours,
          roadmapMarkdown: data.plan,
        });
      }
    } catch (err) {
      console.error("Failed plan gen:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-6xl animate-fadeIn">
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#feab4e]/15 text-[#feab4e] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Neuroscience + AI Generator</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Create Your <span className="text-[#47cde6]">Study Roadmap</span>
        </h1>
        <p className="text-slate-300 max-w-xl mx-auto">
          Input your subject and timeline below. Our AI will compute an optimized, cognitive learning trajectory tailored to your goals.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Form Controls */}
        <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border border-white/10 shadow-xl bg-[#121c33]/80">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#47cde6]" />
            <span>Curriculum Parameters</span>
          </h2>

          <form onSubmit={handleGeneratePlan} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Target Subject / Exam Title
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. AP Physics C, Human Anatomy, Linear Algebra"
                required
                className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#feab4e]" />
                  <span>Timeline / Goal</span>
                </label>
                <input
                  type="text"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  placeholder="e.g. 2 Weeks"
                  className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Daily Budget</span>
                </label>
                <select
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm transition-all"
                >
                  <option value={1}>1 Hour / Day</option>
                  <option value={2}>2 Hours / Day</option>
                  <option value={3}>3 Hours / Day</option>
                  <option value={4}>4+ Hours (Deep Flow)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Current Proficiency Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setCurrentLevel(lvl)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      currentLevel === lvl
                        ? "bg-[#47cde6] text-[#0b1326] border-[#47cde6]"
                        : "bg-[#0b1326]/60 text-slate-300 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-[#47cde6] to-teal-400 text-[#0b1326] font-bold rounded-xl text-base ambient-glow hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Synthesizing Plan...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 fill-current" />
                  <span>Generate AI Roadmap</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Roadmap Display */}
        <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-400/30 shadow-2xl min-h-[500px] bg-[#0b1326]/90 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
            <BookOpen className="w-64 h-64 text-[#47cde6]" />
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center h-96 space-y-4 text-center">
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 border-2 border-[#47cde6] border-t-transparent animate-spin flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#47cde6]" />
              </div>
              <p className="text-lg font-bold text-white">Analyzing learning velocity & retention graphs...</p>
              <p className="text-sm text-slate-400 max-w-sm">
                Optimizing study checkpoints for {subject} based on cognitive load balance.
              </p>
            </div>
          ) : plan ? (
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-cyan-400/20 text-cyan-300 font-mono text-xs rounded-lg uppercase">
                    {plan.subject}
                  </span>
                  <span className="text-slate-400 text-xs">• {plan.examDate}</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Active Plan</span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none text-slate-200 space-y-4 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                {plan.roadmapMarkdown}
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end gap-3">
                <button 
                  onClick={() => alert("Roadmap pinned to your HUD Focus widget!")}
                  className="px-6 py-2.5 bg-[#47cde6]/15 text-[#47cde6] hover:bg-[#47cde6]/25 font-bold text-sm rounded-xl transition-all cursor-pointer border border-[#47cde6]/30"
                >
                  Pin to HUD Dashboard
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
