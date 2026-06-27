import React, { useState } from "react";
import { CheckCircle2, Circle, Plus, Sparkles, Wand2, Loader2, Award, Zap, Brain, Trash2 } from "lucide-react";
import confetti from "canvas-confetti";
import { MicroTask, UserProfile } from "../types";

interface TaskMasteryViewProps {
  tasks: MicroTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: MicroTask) => void;
  onDeleteTask: (id: string) => void;
  user: UserProfile;
}

export const TaskMasteryView: React.FC<TaskMasteryViewProps> = ({
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  user,
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCategory, setNewTaskCategory] = useState<"Deep Work" | "Review" | "Practice">("Deep Work");
  const [newTaskMins, setNewTaskMins] = useState(25);

  // AI Project Breakdown state
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDeadline, setProjectDeadline] = useState("In 5 Days");
  const [projectComplexity, setProjectComplexity] = useState("High");
  const [breakingDown, setBreakingDown] = useState(false);

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const task: MicroTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      xp: newTaskCategory === "Deep Work" ? 150 : newTaskCategory === "Practice" ? 180 : 100,
      estimatedMins: newTaskMins,
      category: newTaskCategory,
      completed: false,
    };
    onAddTask(task);
    setNewTaskTitle("");
  };

  const handleToggle = (id: string, currentlyCompleted: boolean) => {
    onToggleTask(id);
    if (!currentlyCompleted) {
      // Trigger confetti & XP celebrate
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.8 },
        colors: ["#47cde6", "#4edea3", "#feab4e", "#c3c0ff"],
      });
    }
  };

  const handleAIBreakdown = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || breakingDown) return;

    setBreakingDown(true);
    try {
      const res = await fetch("/api/ai/prioritize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectTitle,
          deadline: projectDeadline,
          complexity: projectComplexity,
        }),
      });
      const data = await res.json();
      if (Array.isArray(data.tasks)) {
        data.tasks.forEach((item: any, idx: number) => {
          onAddTask({
            id: `ai-gen-${Date.now()}-${idx}`,
            title: item.title || `Micro-step ${idx + 1}`,
            xp: Number(item.xp) || 120,
            estimatedMins: Number(item.estimatedMins) || 20,
            category: item.category || "Deep Work",
            completed: false,
          });
        });
        setProjectTitle("");
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.5 },
        });
      }
    } catch (err) {
      console.error("AI Prioritize error:", err);
      alert("Encountered an issue computing neuroscience project breakdown.");
    } finally {
      setBreakingDown(false);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-6xl animate-fadeIn">
      {/* Title Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/15 text-cyan-300 text-xs font-bold uppercase tracking-wider">
          <Brain className="w-3.5 h-3.5" />
          <span>Neuroscience Smart Prioritization 2.0</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Academic <span className="text-[#47cde6]">Task Mastery</span>
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Break down massive projects into manageable micro-tasks. Complete sessions to earn XP and conquer procrastination flow.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: AI Project Deconstructor */}
        <div className="lg:col-span-5 space-y-8">
          <div className="glass-panel p-8 rounded-3xl border border-[#47cde6]/30 shadow-2xl bg-[#121c33]/90 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 text-[#47cde6] text-xs font-bold uppercase tracking-wider mb-2">
              <Wand2 className="w-4 h-4" />
              <span>AI Deconstructor Engine</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Smart Project Breakdown</h2>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Dreading a massive assignment? Type the project title below. AI will slice it into bite-sized, dopamine-rewarded checkpoints.
            </p>

            <form onSubmit={handleAIBreakdown} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Overwhelming Assignment / Chapter
                </label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. 10-Page Research Paper on Bioethics"
                  required
                  className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                    Urgency / Deadline
                  </label>
                  <input
                    type="text"
                    value={projectDeadline}
                    onChange={(e) => setProjectDeadline(e.target.value)}
                    placeholder="e.g. Tomorrow"
                    className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-3 py-2.5 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                    Cognitive Load
                  </label>
                  <select
                    value={projectComplexity}
                    onChange={(e) => setProjectComplexity(e.target.value)}
                    className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-3 py-2.5 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-xs"
                  >
                    <option value="Low">Low Effort</option>
                    <option value="Medium">Medium Effort</option>
                    <option value="High">High Complexity</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={breakingDown || !projectTitle.trim()}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-400 via-[#47cde6] to-teal-400 text-[#0b1326] font-bold rounded-xl text-sm ambient-glow hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
              >
                {breakingDown ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Neuro-Deconstructing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 fill-current" />
                    <span>Compute Micro-Task Flow</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Manual Add Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl bg-[#0e172d]">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#47cde6]" />
              <span>Add Single Micro-Task</span>
            </h3>

            <form onSubmit={handleManualAdd} className="space-y-4">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="e.g. Read Chapter 5 Summary"
                required
                className="w-full bg-[#0b1326] border border-white/15 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#47cde6] outline-none text-sm transition-all"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newTaskCategory}
                  onChange={(e: any) => setNewTaskCategory(e.target.value)}
                  className="bg-[#0b1326] border border-white/15 rounded-xl px-3 py-2 text-slate-200 text-xs outline-none"
                >
                  <option value="Deep Work">⚡ Deep Work</option>
                  <option value="Review">🔄 Review</option>
                  <option value="Practice">🎯 Practice</option>
                </select>

                <select
                  value={newTaskMins}
                  onChange={(e) => setNewTaskMins(Number(e.target.value))}
                  className="bg-[#0b1326] border border-white/15 rounded-xl px-3 py-2 text-slate-200 text-xs outline-none"
                >
                  <option value={15}>15 Mins</option>
                  <option value={25}>25 Mins (Pomodoro)</option>
                  <option value={45}>45 Mins</option>
                  <option value={60}>60 Mins Flow</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs transition-all cursor-pointer border border-white/15"
              >
                + Append to Flow List
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Task List Stage */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl bg-[#0b1326]/90">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                  <span>Current Study Queue</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-xs font-bold font-mono">
                    {completedCount} / {tasks.length} Done
                  </span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Click any task checkbox to trigger XP rewards & advance streak HUD.
                </p>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#feab4e]/15 text-[#feab4e] text-xs font-extrabold">
                <Zap className="w-4 h-4 fill-current" />
                <span>+ XP Boost Active</span>
              </div>
            </div>

            {/* List */}
            <div className="pt-6 space-y-3.5">
              {tasks.length === 0 ? (
                <div className="text-center py-16 text-slate-400 space-y-3">
                  <Award className="w-12 h-12 text-slate-600 mx-auto" />
                  <p className="text-base font-semibold">Your study queue is entirely clear!</p>
                  <p className="text-xs">Use the AI Deconstructor on the left to plan your next study sprint.</p>
                </div>
              ) : (
                tasks.map((t) => (
                  <div
                    key={t.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 group ${
                      t.completed
                        ? "bg-[#121c33]/40 border-emerald-500/30 opacity-60"
                        : "bg-[#121c33] border-white/10 hover:border-cyan-400/50 hover:bg-[#172442] shadow-lg"
                    }`}
                  >
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <button
                        onClick={() => handleToggle(t.id, t.completed)}
                        className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110 cursor-pointer ${
                          t.completed
                            ? "bg-emerald-400 text-[#0b1326]"
                            : "border-2 border-slate-400 hover:border-[#47cde6] text-transparent"
                        }`}
                      >
                        {t.completed ? <CheckCircle2 className="w-5 h-5 fill-current" /> : <Circle className="w-5 h-5" />}
                      </button>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-semibold text-sm sm:text-base truncate ${
                            t.completed ? "line-through text-slate-400" : "text-white group-hover:text-cyan-100"
                          }`}
                        >
                          {t.title}
                        </p>
                        <div className="flex items-center gap-3 mt-1 text-[11px] font-medium text-slate-400">
                          <span
                            className={`px-2 py-0.5 rounded ${
                              t.category === "Deep Work"
                                ? "bg-purple-500/20 text-purple-300"
                                : t.category === "Practice"
                                ? "bg-cyan-500/20 text-cyan-300"
                                : "bg-amber-500/20 text-amber-300"
                            }`}
                          >
                            {t.category}
                          </span>
                          <span>• ~{t.estimatedMins} mins</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#47cde6]/15 text-[#47cde6] font-extrabold text-xs whitespace-nowrap">
                        +{t.xp} XP
                      </span>

                      <button
                        onClick={() => onDeleteTask(t.id)}
                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                        title="Delete checkpoint"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
