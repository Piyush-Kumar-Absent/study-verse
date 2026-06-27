import React, { useState } from "react";
import { Bot, Send, Check } from "lucide-react";
import { NavigationTab } from "../types";

interface FooterProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <footer className="border-t border-white/10 py-20 bg-[#070d1a] text-slate-300">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <div 
            onClick={() => onNavigate("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 bg-[#47cde6] rounded-xl flex items-center justify-center text-[#0b1326] ambient-glow">
              <Bot className="w-5 h-5" />
            </div>
            <span className="font-bold text-2xl text-white tracking-tight">StudyVerse</span>
          </div>
          <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
            Pioneering the future of education through human-centric artificial intelligence and gamified cognitive science.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="font-bold text-base text-white mb-6 tracking-wide">Product</h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <button onClick={() => onNavigate("planner")} className="hover:text-[#47cde6] transition-colors">
                Study Planner
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("assistant")} className="hover:text-[#47cde6] transition-colors">
                AI Assistant
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("tasks")} className="hover:text-[#47cde6] transition-colors">
                Task Mastery
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("gamification")} className="hover:text-[#47cde6] transition-colors">
                Gamification
              </button>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-bold text-base text-white mb-6 tracking-wide">Company</h4>
          <ul className="space-y-3.5 text-sm">
            <li><a href="#about" className="hover:text-[#47cde6] transition-colors">About Us</a></li>
            <li><a href="#privacy" className="hover:text-[#47cde6] transition-colors">Privacy Policy</a></li>
            <li><a href="#careers" className="hover:text-[#47cde6] transition-colors">Careers</a></li>
            <li><a href="#blog" className="hover:text-[#47cde6] transition-colors">Blog</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-bold text-base text-white mb-6 tracking-wide">Newsletter</h4>
          <p className="text-slate-400 text-sm mb-4 leading-relaxed">
            Get the latest study tips and AI updates delivered to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="bg-[#121c33] border border-white/10 rounded-xl px-4 py-2.5 w-full focus:ring-2 focus:ring-[#47cde6] focus:border-transparent outline-none text-white text-sm placeholder:text-slate-500 transition-all"
            />
            <button
              type="submit"
              className="p-2.5 bg-[#47cde6] text-[#0b1326] rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer flex-shrink-0"
              title="Subscribe"
            >
              {subscribed ? <Check className="w-5 h-5 text-emerald-900" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-emerald-400 mt-2 font-medium">✨ You're subscribed to StudyVerse tips!</p>
          )}
        </div>
      </div>

      {/* Copyright & Social */}
      <div className="container mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
        <p>© 2024 StudyVerse Inc. All rights reserved.</p>
        <div className="flex gap-8 font-medium">
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#47cde6] transition-colors">Twitter</a>
          <a href="https://discord.com" target="_blank" rel="noreferrer" className="hover:text-[#47cde6] transition-colors">Discord</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#47cde6] transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};
