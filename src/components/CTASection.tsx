import React from "react";
import { Sparkles } from "lucide-react";

interface CTASectionProps {
  onStart: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onStart }) => {
  return (
    <section className="container mx-auto px-6 md:px-12 py-24">
      <div className="glass-panel rounded-[3rem] p-10 sm:p-16 md:p-24 text-center relative overflow-hidden border border-cyan-400/30 shadow-2xl">
        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#feab4e]/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transform Academic Results</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Ready to <span className="text-[#47cde6]">Level Up</span> Your Grades?
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Join the next generation of top-performing students. No more cramming, no more stress, just pure academic flow.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
            <button
              onClick={onStart}
              className="px-10 py-5 bg-[#47cde6] text-[#0b1326] font-extrabold rounded-2xl text-lg ambient-glow hover:scale-105 active:scale-95 transition-all shadow-[0_0_35px_-5px_rgba(71,205,230,0.6)] cursor-pointer w-full sm:w-auto"
            >
              Create Your Free Account
            </button>
            <button
              onClick={onStart}
              className="px-10 py-5 border border-white/25 rounded-2xl font-bold text-lg text-white hover:bg-white/10 transition-all cursor-pointer w-full sm:w-auto"
            >
              View Interactive Demo
            </button>
          </div>

          <p className="text-xs text-slate-400 font-medium tracking-wide pt-2">
            No credit card required • Join 12,000+ students today
          </p>
        </div>
      </div>
    </section>
  );
};
